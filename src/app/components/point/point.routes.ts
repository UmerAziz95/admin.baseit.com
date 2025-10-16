import { Routes } from '@angular/router';

import { Point } from './point';
import { PermissionGuard } from '../../core/guard/permission.guard';

export default [
  {
    path: '',
    component: Point,
    canActivate: [PermissionGuard],
    data: {
      permission: 'point.index',
    },
  },
] as Routes;
