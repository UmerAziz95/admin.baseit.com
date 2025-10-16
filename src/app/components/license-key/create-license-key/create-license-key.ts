import { Component } from '@angular/core';

import { PageWrapper } from '../../../shared/components/page-wrapper/page-wrapper';
import { FormLicenseKey } from '../form-license-key/form-license-key';

@Component({
  selector: 'app-create-license-key',
  templateUrl: './create-license-key.html',
  styleUrl: './create-license-key.scss',
  imports: [PageWrapper, FormLicenseKey],
})
export class CreateLicenseKey {}
