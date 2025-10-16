import { Routes } from '@angular/router';

import { VendorWallet } from './vendor-wallet';
import { PermissionGuard } from '../../core/guard/permission.guard';

export default [
  {
    path: '',
    component: VendorWallet,
    canActivate: [PermissionGuard],
    data: {
      permission: 'vendor_wallet.index',
    },
  },
] as Routes;
