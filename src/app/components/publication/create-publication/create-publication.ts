import { Component } from '@angular/core';

import { PageWrapper } from '../../../shared/components/page-wrapper/page-wrapper';
import { FormPublication } from '../form-publication/form-publication';

@Component({
  selector: 'app-create-publication',
  imports: [PageWrapper, FormPublication],
  templateUrl: './create-publication.html',
  styleUrl: './create-publication.scss',
})
export class CreatePublication {}
