import { Routes } from '@angular/router';

import { Reports } from './reports';

export default [
  {
    path: '',
    component: Reports,
    data: {
      permission: 'reports.index',
    },
  },
] as Routes;
