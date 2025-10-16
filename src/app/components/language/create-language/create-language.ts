import { Component } from '@angular/core';

import { PageWrapper } from '../../../shared/components/page-wrapper/page-wrapper';
import { FormLanguage } from '../form-language/form-language';

@Component({
  selector: 'app-create-language',
  templateUrl: './create-language.html',
  styleUrl: './create-language.scss',
  imports: [PageWrapper, FormLanguage],
})
export class CreateLanguage {}
