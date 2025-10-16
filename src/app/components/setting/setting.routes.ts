import { Routes } from '@angular/router';

import { Setting } from './setting';
import { PermissionGuard } from '../../core/guard/permission.guard';

export default [
  {
    path: '',
    component: Setting,
    canActivate: [PermissionGuard],
    data: {
      permission: 'setting.index',
    },
  },
] as Routes;
