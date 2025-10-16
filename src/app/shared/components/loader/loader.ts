import { Component, input } from '@angular/core';

import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-loader',
  imports: [TranslatePipe],
  templateUrl: './loader.html',
  styleUrls: ['./loader.scss'],
})
export class Loader {
  readonly loaderClass = input<string>('loader-wrapper');
}
