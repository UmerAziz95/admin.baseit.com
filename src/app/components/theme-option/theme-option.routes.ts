import { Routes } from '@angular/router';

import { ThemeOption } from './theme-option';
import { PermissionGuard } from '../../core/guard/permission.guard';

export default [
  {
    path: '',
    component: ThemeOption,
    canActivate: [PermissionGuard],
    data: {
      permission: 'theme_option.index',
    },
  },
  {
    path: ':lang',
    component: ThemeOption,
    canActivate: [PermissionGuard],
    data: {
      permission: 'theme_option.index',
    },
  },
] as Routes;
