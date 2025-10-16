import { Routes } from '@angular/router';

import { Review } from './review';
import { PermissionGuard } from '../../core/guard/permission.guard';

export default [
  {
    path: '',
    component: Review,
    canActivate: [PermissionGuard],
    data: {
      permission: 'review.index',
    },
  },
] as Routes;
