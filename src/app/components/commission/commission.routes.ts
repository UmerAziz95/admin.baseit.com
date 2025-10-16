import { Routes } from '@angular/router';

import { Commission } from './commission';
import { PermissionGuard } from '../../core/guard/permission.guard';

export default [
  {
    path: '',
    component: Commission,
    canActivate: [PermissionGuard],
    data: {
      permission: 'commission_history.index',
    },
  },
] as Routes;
