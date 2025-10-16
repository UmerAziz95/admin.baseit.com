import { IAttachment } from './attachment.interface';

export interface IThemeOption {
  id: number;
  options: IOption;
}

export interface IOption {
  logo: ILogo;
  general: IGeneral;
  seo: ISEO;
  header: IHeader;
  footer: IFooter;
  blog: IBlog;
  product: IProductThemeOption;
  collection: ICollection;
  seller: ISeller;
  about_us: IAboutUs;
  contact_us: IContact;
  error_page: IErrorPage;
  popup: IPopup;
}

export interface ILogo {
  header_logo_id: number;
  footer_logo_id: number;
  favicon_icon_id: number;
  favicon_icon: IAttachment;
  header_logo: IAttachment;
  footer_logo: IAttachment;
}

export interface IGeneral {
  site_title: string;
  site_tagline: string;
  sticky_cart_enable: boolean;
  preloader_enable: number | boolean;
  back_to_top_enable: number | boolean;
  cart_style: string;
  customizer_enable: number | boolean;
  language_direction: string;
  hover_color: string;
  primary_color: string;
  secondary_color: string;
  link_color: string;
  mode: string;
  celebration_effect: boolean;
  seller_register_url: string;
  exit_tagline_enable: boolean;
  taglines: string[];
}

export interface ISEO {
  meta_tags: string;
  meta_title: string;
  meta_description: string;
  og_title: string;
  og_description: string;
  og_image_id: number;
  og_image: IAttachment;
}

export interface IHeader {
  sticky_header_enable: number | boolean;
  header_options: string;
  page_top_bar_enable: number | boolean;
  top_bar_content: ITopBarContent[];
  page_top_bar_dark: number | boolean;
  support_number: string;
  today_deals: [];
  category_ids: number[];
}

export interface ITopBarContent {
  content: string;
}

export interface IFooter {
  footer_style: string;
  bg_image: string;
  title: string;
  sub_title: string;
  footer_copyright: number | boolean;
  copyright_content: string;
  footer_about: string;
  about_address: string;
  about_email: string;
  footer_categories: number[];
  footer_pages: [];
  useful_link: ICustomDropdown[];
  help_center: ICustomDropdown[];
  support_number: number;
  support_email: string;
  play_store_url: string;
  app_store_url: string;
  social_media_enable: number | boolean;
  facebook: string;
  instagram: string;
  twitter: string;
  pinterest: string;
}

export interface ICustomDropdown {
  id: number;
  name: string;
  value: string;
}

export interface IBlog {
  blog_style: string;
  blog_sidebar_type: string;
  blog_author_enable: number | boolean;
  read_more_enable: number | boolean;
}

export interface ISeller {
  about: About;
  services: IServices;
  steps: Steps;
  start_selling: Step;
  store_layout: string;
  store_details: string;
  store_image_url: string;
}

export interface IAboutUs {
  about: AboutSection;
  clients: Clients;
  team: Team;
  testimonial: Testimonial;
  blog: IBlog;
}

export interface AboutSection {
  status: boolean;
  content_left_image_url: string;
  content_right_image_url: string;
  sub_title: string;
  title: string;
  description: string;
  futures: AboutFutures[];
}

export interface AboutFutures {
  icon: string;
  title: string;
}

export interface About {
  status: boolean;
  title: string;
  description: string;
  image_url: string;
}

export interface Clients {
  status: boolean;
  sub_title: string;
  title: string;
  content: ClientsContent[];
}

export interface ClientsContent {
  icon: string;
  title: string;
  description: string;
}

export interface Team {
  status: boolean;
  sub_title: string;
  title: string;
  members: Member[];
}

export interface Member {
  profile_image_url: string;
  name: string;
  designation: string;
  description: string;
  instagram: string;
  twitter: string;
  pinterest: string;
  facebook: string;
}

export interface Testimonial {
  status: boolean;
  sub_title: string;
  title: string;
  reviews: IReview[];
}

export interface IReview {
  title: string;
  profile_image_url: string;
  name: string;
  designation: string;
  review: string;
}

export interface IBlog {
  status: boolean;
  blog_ids: number[];
}

export interface IServices {
  status: boolean;
  title: string;
  service_1: Service;
  service_2: Service;
  service_3: Service;
  service_4: Service;
}

export interface Service {
  status: boolean;
  title: string;
  description: string;
  image_url: string;
}

export interface Steps {
  status: boolean;
  title: string;
  step_1: Step;
  step_2: Step;
  step_3: Step;
}

export interface Step {
  status: boolean;
  title: string;
  description: string;
}

export interface IContact {
  contact_image_url: string;
  detail_1: Detail;
  detail_2: Detail;
  detail_3: Detail;
  detail_4: Detail;
}

export interface Detail {
  label: string;
  icon: string;
  text: string;
}

export interface IErrorPage {
  error_page_content: string;
  back_button_enable: number | boolean;
  back_button_text: string;
}

export interface IPopup {
  news_letter: INewsLetter;
  exit: Exit;
}

export interface INewsLetter {
  is_enable: boolean;
  image_url: string;
  offer: string;
  title: string;
  description: string;
}

export interface Exit {
  is_enable: boolean;
  image_url: string;
  title: string;
  sub_title: string;
  description: string;
}

export interface IProductThemeOption {
  product_layout: string;
  product_box_variant: string;
  is_trending_product: boolean;
  banner_enable: boolean;
  banner_image_url: string;
  safe_checkout: boolean;
  safe_checkout_image: string;
  secure_checkout: boolean;
  secure_checkout_image: string;
  encourage_order: boolean;
  encourage_max_order_count: number;
  encourage_view: boolean;
  encourage_max_view_count: number;
  sticky_checkout: boolean;
  sticky_product: boolean;
  social_share: boolean;
  shipping_and_return: string;
  image_bg: boolean;
  product_box_bg: boolean;
  product_box_border: boolean;
  full_border: boolean;
}

export interface ICollection {
  collection_layout: string;
  collection_banner_image_url: string;
  collection_categories_ids: number[];
}

export interface Images {
  image_url: string;
}
