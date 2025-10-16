import { Location } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';

import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-error403',
  imports: [TranslateModule, RouterModule],
  templateUrl: './error403.html',
  styleUrls: ['./error403.scss'],
})
export class Error403 {
  private location = inject(Location);

  back() {
    this.location.back();
  }
}
