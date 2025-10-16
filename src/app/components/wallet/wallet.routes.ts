import { Routes } from '@angular/router';

import { Wallet } from './wallet';
import { PermissionGuard } from '../../core/guard/permission.guard';

export default [
  {
    path: '',
    component: Wallet,
    canActivate: [PermissionGuard],
    data: {
      permission: 'wallet.index',
    },
  },
] as Routes;
