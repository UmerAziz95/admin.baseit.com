import { Routes } from '@angular/router';

import { AppSetting } from './app-setting';
import { PermissionGuard } from '../../core/guard/permission.guard';

export default [
  {
    path: '',
    component: AppSetting,
    canActivate: [PermissionGuard],
    data: {
      permission: 'setting.index',
    },
  },
] as Routes;
