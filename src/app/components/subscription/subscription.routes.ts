import { Routes } from '@angular/router';

import { Subscription } from './subscription';
import { PermissionGuard } from '../../core/guard/permission.guard';

export default [
  {
    path: '',
    component: Subscription,
    canActivate: [PermissionGuard],
    data: {
      permission: 'subscribe.index',
    },
  },
] as Routes;
