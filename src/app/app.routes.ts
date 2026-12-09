
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./layout/layout')
        .then(m => m.Layout),

    children: [
      {
        path: '',
        loadComponent: () =>
          import('./pages/home/home')
            .then(m => m.Home)
      },
      {
        path: 'overview',
        loadComponent: () =>
          import('./pages/about/overview/overview')
            .then(m => m.overview)
      },
      {
        path: 'resources',
        loadComponent: () =>
          import('./pages/resources/project documents/projDocu')
            .then(m => m.projDocu)
      },
      {
        path: 'sbac',
        loadComponent: () =>
          import('./pages/opportunities/special bids and award comitee (SBAC)/sbac')
            .then(m => m.sbac)
      },
      {
        path: 'contact',
        loadComponent: () =>
          import('./pages/contact/contact')
            .then(m => m.contact)
      },
      {
        path: '**',
        loadComponent: () =>
          import('./shared/not-found/not-found')
            .then(m => m.NotFound)
      }
    ]
  }
];
