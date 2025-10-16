import { Component } from '@angular/core';

import { PageWrapper } from '../../../shared/components/page-wrapper/page-wrapper';
import { FormNotice } from '../form-notice/form-notice';

@Component({
  selector: 'app-edit-notice',
  templateUrl: './edit-notice.html',
  styleUrl: './edit-notice.scss',
  imports: [PageWrapper, FormNotice],
})
export class EditNotice {}
