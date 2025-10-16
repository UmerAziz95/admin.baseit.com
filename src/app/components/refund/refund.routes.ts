import { Routes } from '@angular/router';

import { Refund } from './refund';
import { PermissionGuard } from '../../core/guard/permission.guard';

export default [
  {
    path: '',
    component: Refund,
    canActivate: [PermissionGuard],
    data: {
      permission: 'refund.index',
    },
  },
] as Routes;
