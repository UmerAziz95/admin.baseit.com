import { Routes } from '@angular/router';

export const error: Routes = [
  {
    path: '',
    children: [
      {
        path: '403',
        loadComponent: () => import('./error403/error403').then(m => m.Error403),
      },
    ],
  },
];
