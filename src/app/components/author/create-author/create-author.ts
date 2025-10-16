import { Component } from '@angular/core';

import { PageWrapper } from '../../../shared/components/page-wrapper/page-wrapper';
import { FormAuthor } from '../form-author/form-author';

@Component({
  selector: 'app-create-author',
  imports: [PageWrapper, FormAuthor],
  templateUrl: './create-author.html',
  styleUrl: './create-author.scss',
})
export class CreateAuthor {}
