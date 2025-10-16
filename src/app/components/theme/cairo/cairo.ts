import { AsyncPipe } from '@angular/common';
import { Component, DOCUMENT, inject, Renderer2 } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

import {
  NgbNav,
  NgbNavContent,
  NgbNavItem,
  NgbNavItemRole,
  NgbNavLink,
  NgbNavLinkBase,
  NgbNavOutlet,
} from '@ng-bootstrap/ng-bootstrap';
import { TranslateModule } from '@ngx-translate/core';
import { Store } from '@ngxs/store';
import { Select2, Select2Data, Select2Module, Select2SearchEvent } from 'ng-select2-component';
import { debounceTime, forkJoin, Observable, Subject } from 'rxjs';

import { GetBlogsAction } from '../../../shared/action/blog.action';
import { GetCategoriesAction } from '../../../shared/action/category.action';
import { GetProductsAction } from '../../../shared/action/product.action';
import { GetStoresAction } from '../../../shared/action/store.action';
import { GetHomePageAction, UpdateHomePageAction } from '../../../shared/action/theme.action';
import { PageWrapper } from '../../../shared/components/page-wrapper/page-wrapper';
import { AdvancedDropdown } from '../../../shared/components/ui/advanced-dropdown/advanced-dropdown';
import { Button } from '../../../shared/components/ui/button/button';
import { FormFields } from '../../../shared/components/ui/form-fields/form-fields';
import { ImageUpload } from '../../../shared/components/ui/image-upload/image-upload';
import { LanguageRedirection } from '../../../shared/components/ui/language-redirection/language-redirection';
import * as data from '../../../shared/data/home-page';
import * as media from '../../../shared/data/media-config';
import { HasPermissionDirective } from '../../../shared/directive/has-permission.directive';
import { ICategoryModel } from '../../../shared/interface/category.interface';
import { Params } from '../../../shared/interface/core.interface';
import { IMoscow } from '../../../shared/interface/theme.interface';
import { BlogState } from '../../../shared/state/blog.state';
import { BrandState } from '../../../shared/state/brand.state';
import { CategoryState } from '../../../shared/state/category.state';
import { ProductState } from '../../../shared/state/product.state';
import { StoreState } from '../../../shared/state/store.state';
import { ThemeState } from '../../../shared/state/theme.state';

@Component({
  selector: 'app-cairo',
  templateUrl: './cairo.html',
  styleUrl: './cairo.scss',
  imports: [
    PageWrapper,
    LanguageRedirection,
    ReactiveFormsModule,
    NgbNav,
    NgbNavItem,
    NgbNavItemRole,
    NgbNavLink,
    NgbNavLinkBase,
    NgbNavContent,
    FormFields,
    ImageUpload,
    AdvancedDropdown,
    Select2Module,
    NgbNavOutlet,
    HasPermissionDirective,
    Button,
    AsyncPipe,
    TranslateModule,
  ],
})
export class Cairo {
  private store = inject(Store);
  formBuilder = inject(FormBuilder);
  private renderer = inject(Renderer2);
  private document = inject<Document>(DOCUMENT);

  product$: Observable<Select2Data> = inject(Store).select(ProductState.products);
  home_page$: Observable<IMoscow> = inject(Store).select(ThemeState.homePage);
  category$: Observable<ICategoryModel> = inject(Store).select(
    CategoryState.category,
  ) as Observable<ICategoryModel>;
  brand$: Observable<Select2Data> = inject(Store).select(BrandState.brands);
  store$: Observable<Select2Data> = inject(Store).select(StoreState.stores);
  blogs$: Observable<Select2Data> = inject(Store).select(BlogState.blogs);

  public page_data: IMoscow;
  public active = 'home_banner';
  public form: FormGroup;
  public banner = 1;
  public slider_product = 1;
  public sort = data.sort;
  public product_list_type = data.product_list_type;
  public mediaConfig = media.mediaConfig;
  public selectedSearchCategories: number[];
  public selectedListCategories: number[];
  public selectedList2Categories: number[];
  public selectedProductsCategories: number[];

  private search = new Subject<string>();
  private destroy$ = new Subject<void>();

  public filter = {
    status: 1,
    search: '',
    paginate: 15,
    ids: '',
    with_union_products: 0,
    is_approved: 1,
  };

  constructor() {
    this.form = new FormGroup({
      content: new FormGroup({
        home_banner: new FormGroup({
          status: new FormControl(false),
          main_banner: new FormGroup({
            image_url: new FormControl(''),
            title: new FormControl(''),
            sub_title: new FormControl(''),
            search_enable: new FormControl(true),
            category_ids: new FormControl([]),
          }),
        }),
        categories_icon_list: new FormGroup({
          status: new FormControl(false),
          category_ids: new FormControl([]),
        }),
        products_list_1: new FormGroup({
          title: new FormControl(''),
          product_ids: new FormControl([]),
          status: new FormControl(true),
        }),
        categories_icon_list_2: new FormGroup({
          status: new FormControl(true),
          title: new FormControl(''),
          category_ids: new FormControl([]),
        }),
        slider_product: new FormGroup({
          status: new FormControl(true),
          image_url: new FormControl(''),
          title: new FormControl(''),
          description: new FormControl(''),
          product_ids: new FormControl([]),
        }),
        seller: new FormGroup({
          status: new FormControl(true),
          title: new FormControl(),
          store_ids: new FormControl([]),
        }),
        categories_products: new FormGroup({
          title: new FormControl(''),
          status: new FormControl(true),
          category_ids: new FormControl([]),
        }),
        featured_blogs: new FormGroup({
          status: new FormControl(true),
          title: new FormControl(),
          description: new FormControl(),
          blog_ids: new FormControl([]),
        }),
        brands: new FormGroup({
          status: new FormControl(true),
          brand_ids: new FormControl([]),
        }),
        news_letter: new FormGroup({
          status: new FormControl(false),
          title: new FormControl(''),
          image_url: new FormControl(''),
          sub_title: new FormControl(''),
        }),
        products_ids: new FormControl([]),
      }),
      slug: new FormControl('cairo'),
    });
  }

  ngOnInit() {
    const categories$ = this.store.dispatch(
      new GetCategoriesAction({ status: 1, type: 'product' }),
    );
    const home_page$ = this.store.dispatch(new GetHomePageAction({ slug: 'cairo' }));
    const seller$ = this.store.dispatch(new GetStoresAction({ status: 1 }));
    const blogs$ = this.store.dispatch(new GetBlogsAction({ status: 1 }));

    forkJoin([home_page$, categories$, seller$, blogs$]).subscribe({
      complete: () => {
        this.store.select(ThemeState.homePage).subscribe({
          next: homePage => {
            if (homePage?.content?.products_ids) {
              this.filter['paginate'] =
                homePage?.content?.products_ids?.length >= 15
                  ? homePage?.content?.products_ids?.length
                  : 15;
              this.filter['ids'] = homePage?.content?.products_ids?.join();
              this.filter['with_union_products'] = homePage?.content?.products_ids?.length
                ? homePage?.content?.products_ids?.length >= 15
                  ? 0
                  : 1
                : 0;
            }
            this.patchForm();
            this.renderer.addClass(this.document.body, 'loader-none');
            this.store.dispatch(new GetProductsAction(this.filter)).subscribe({
              complete: () => {
                this.patchForm();
              },
            });
          },
        });
      },
    });

    this.search
      .pipe(debounceTime(300)) // Adjust the debounce time as needed (in milliseconds)
      .subscribe(inputValue => {
        this.store.dispatch(
          new GetProductsAction({ status: 1, is_approved: 1, paginate: 15, search: inputValue }),
        );
        this.renderer.addClass(this.document.body, 'loader-none');
      });
  }

  patchForm() {
    this.store.select(ThemeState.homePage).subscribe(homePage => {
      this.page_data = homePage;
      this.selectedSearchCategories =
        homePage?.content?.home_banner?.main_banner?.category_ids || [];
      this.selectedListCategories = homePage?.content?.categories_icon_list?.category_ids || [];
      this.selectedList2Categories = homePage?.content?.categories_icon_list_2?.category_ids || [];
      this.selectedProductsCategories = homePage?.content?.categories_products?.category_ids || [];
      this.form.patchValue({
        content: {
          home_banner: {
            status: homePage?.content?.home_banner?.status,
            main_banner: {
              image_url: homePage?.content?.home_banner?.main_banner?.image_url,
              title: homePage?.content?.home_banner?.main_banner?.title,
              sub_title: homePage?.content?.home_banner?.main_banner?.sub_title,
              search_enable: homePage?.content?.home_banner?.main_banner?.search_enable,
              category_ids: homePage?.content?.home_banner?.main_banner?.category_ids,
            },
          },
          categories_icon_list: {
            status: homePage?.content?.categories_icon_list?.status,
            category_ids: homePage?.content?.categories_icon_list?.category_ids,
          },
          products_list_1: {
            title: homePage?.content?.products_list_1?.title,
            product_ids: homePage?.content?.products_list_1?.product_ids,
            status: homePage?.content?.products_list_1?.status,
          },
          categories_icon_list_2: {
            title: homePage?.content?.categories_icon_list_2?.title,
            status: homePage?.content?.categories_icon_list_2?.status,
            category_ids: homePage?.content?.categories_icon_list_2?.category_ids,
          },
          slider_product: {
            status: homePage?.content?.slider_product?.status,
            image_url: homePage?.content?.slider_product?.image_url,
            title: homePage?.content?.slider_product?.title,
            description: homePage?.content?.slider_product?.description,
            product_ids: homePage?.content?.slider_product?.product_ids,
          },
          seller: {
            status: homePage?.content?.seller?.status,
            title: homePage?.content?.seller?.title,
            store_ids: homePage?.content?.seller?.store_ids,
          },
          categories_products: {
            title: homePage?.content?.categories_products?.title,
            status: homePage?.content?.categories_products?.status,
            category_ids: homePage?.content?.categories_products?.category_ids,
          },
          featured_blogs: {
            title: homePage?.content?.featured_blogs?.title,
            description: homePage?.content?.featured_blogs?.description,
            status: homePage?.content?.featured_blogs?.status,
            blog_ids: homePage?.content?.featured_blogs?.blog_ids,
          },
          news_letter: {
            title: homePage?.content?.news_letter?.title,
            status: homePage?.content?.news_letter?.status,
            image_url: homePage?.content?.news_letter?.image_url,
            sub_title: homePage?.content?.news_letter?.sub_title,
          },
          brands: {
            brand_ids: homePage?.content?.brands?.brand_ids,
            status: homePage?.content?.brands?.status,
          },
          products_ids: homePage?.content?.products_ids,
        },
        slug: homePage?.slug,
      });
    });
  }

  selectCategoryItem(data: Number[], key: string) {
    if (Array.isArray(data)) {
      this.form.get(key)?.setValue(data);
    }
  }

  getProducts(filter: Params) {
    this.filter['search'] = filter['search'];
    this.filter['ids'] = this.filter['search'].length
      ? ''
      : this.page_data?.content?.products_ids?.join();
    this.filter['paginate'] =
      this.page_data?.content?.products_ids?.length >= 15
        ? this.page_data?.content?.products_ids?.length
        : 15;
    this.store.dispatch(new GetProductsAction(this.filter));
    this.renderer.addClass(this.document.body, 'loader-none');
  }

  productDropdown(event: Select2) {
    if (event['innerSearchText']) {
      this.search.next('');
      this.getProducts(this.filter);
    }
  }

  searchProduct(event: Select2SearchEvent) {
    this.search.next(event.search);
  }

  // Merge Products Ids
  concatDynamicProductKeys(obj: IMoscow): number[] {
    const result: number[] = [];

    function traverse(value: unknown): void {
      if (Array.isArray(value)) {
        // look inside array
        value.forEach(item => traverse(item));
      } else if (value && typeof value === 'object') {
        for (const [key, val] of Object.entries(value)) {
          if (key === 'product_ids' && Array.isArray(val)) {
            result.push(...val);
          } else if (val && typeof val === 'object') {
            traverse(val);
          }
        }
      }
    }

    traverse(obj);
    return result;
  }

  selectBanner(url: string, key: string) {
    this.form.get(key)?.setValue(url ? url : null);
  }

  submit() {
    const productIds = Array.from(new Set(this.concatDynamicProductKeys(this.form.value)));
    this.form.get('content.products_ids')?.setValue(productIds);

    if (this.form.valid) {
      this.store.dispatch(new UpdateHomePageAction(this.page_data.id, this.form.value));
    }
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
    this.renderer.removeClass(this.document.body, 'loader-none');
  }
}
