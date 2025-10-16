import { Component } from '@angular/core';

import { Menu } from '../menu';

@Component({
  selector: 'app-edit-menu',
  templateUrl: './edit-menu.html',
  styleUrl: './edit-menu.scss',
  imports: [Menu],
})
export class EditMenu {}
