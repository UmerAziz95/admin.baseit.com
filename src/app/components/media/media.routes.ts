import { Routes } from '@angular/router';

import { Media } from './media';
import { PermissionGuard } from '../../core/guard/permission.guard';

export default [
  {
    path: '',
    component: Media,
    canActivate: [PermissionGuard],
    data: {
      permission: 'attachment.index',
    },
  },
] as Routes;
