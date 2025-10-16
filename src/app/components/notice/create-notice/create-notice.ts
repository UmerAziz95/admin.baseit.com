import { Component } from '@angular/core';

import { PageWrapper } from '../../../shared/components/page-wrapper/page-wrapper';
import { FormNotice } from '../form-notice/form-notice';

@Component({
  selector: 'app-create-notice',
  templateUrl: './create-notice.html',
  styleUrl: './create-notice.scss',
  imports: [PageWrapper, FormNotice],
})
export class CreateNotice {}
