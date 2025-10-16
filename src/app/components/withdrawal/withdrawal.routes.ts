import { Routes } from '@angular/router';

import { Withdrawal } from './withdrawal';
import { PermissionGuard } from '../../core/guard/permission.guard';

export default [
  {
    path: '',
    component: Withdrawal,
    canActivate: [PermissionGuard],
    data: {
      permission: 'withdraw_request.index',
    },
  },
] as Routes;
