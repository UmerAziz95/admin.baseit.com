import { Component } from '@angular/core';

import { PageWrapper } from '../../../shared/components/page-wrapper/page-wrapper';
import { FormLanguage } from '../form-language/form-language';

@Component({
  selector: 'app-edit-language',
  templateUrl: './edit-language.html',
  styleUrl: './edit-language.scss',
  imports: [PageWrapper, FormLanguage],
})
export class EditLanguage {}
