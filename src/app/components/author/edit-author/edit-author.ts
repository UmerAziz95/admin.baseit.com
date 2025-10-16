import { Component } from '@angular/core';

import { PageWrapper } from '../../../shared/components/page-wrapper/page-wrapper';
import { FormAuthor } from '../form-author/form-author';

@Component({
  selector: 'app-edit-author',
  imports: [PageWrapper, FormAuthor],
  templateUrl: './edit-author.html',
  styleUrl: './edit-author.scss',
})
export class EditAuthor {}
