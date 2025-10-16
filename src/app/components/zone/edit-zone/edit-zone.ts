import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { PageWrapper } from '../../../shared/components/page-wrapper/page-wrapper';
import { FormZone } from '../form-zone/form-zone';

@Component({
  selector: 'app-edit-zone',
  imports: [CommonModule, PageWrapper, FormZone, FormsModule],
  templateUrl: './edit-zone.html',
  styleUrl: './edit-zone.scss',
})
export class EditZone {}
