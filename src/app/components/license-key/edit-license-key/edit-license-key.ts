import { Component } from '@angular/core';

import { PageWrapper } from '../../../shared/components/page-wrapper/page-wrapper';
import { FormLicenseKey } from '../form-license-key/form-license-key';

@Component({
  selector: 'app-edit-license-key',
  templateUrl: './edit-license-key.html',
  styleUrl: './edit-license-key.scss',
  imports: [PageWrapper, FormLicenseKey],
})
export class EditLicenseKey {}
