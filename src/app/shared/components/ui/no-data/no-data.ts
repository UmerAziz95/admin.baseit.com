import { Component, Input, input } from '@angular/core';

import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-no-data',
  templateUrl: './no-data.html',
  styleUrls: ['./no-data.scss'],
  imports: [TranslateModule],
})
export class NoData {
  readonly class = input<string>('no-data-added');
  @Input() image: string;
  readonly text = input<string>();
}
