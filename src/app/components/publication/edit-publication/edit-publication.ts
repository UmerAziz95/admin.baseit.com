import { Component } from '@angular/core';

import { PageWrapper } from '../../../shared/components/page-wrapper/page-wrapper';
import { FormPublication } from '../form-publication/form-publication';

@Component({
  selector: 'app-edit-publication',
  imports: [PageWrapper, FormPublication],
  templateUrl: './edit-publication.html',
  styleUrl: './edit-publication.scss',
})
export class EditPublication {}
