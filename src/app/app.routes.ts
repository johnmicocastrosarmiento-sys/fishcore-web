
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
        path: 'jobVac',
        loadComponent: () =>
          import('./pages/opportunities/job vacancies/jobVac')
            .then(m => m.jobVac)
      },
      {
        path: 'contact',
        loadComponent: () =>
          import('./pages/contact/contact')
            .then(m => m.contact)
      },
      {
        path: 'pressRelease',
        loadComponent: () =>
          import('./pages/resources/press release/pressRelease')
            .then(m => m.pressRelease)
      },
      {
        path: 'projDocument',
        loadComponent: () =>
          import('./pages/resources/project documents/projDocu')
            .then(m => m.projDocu)
      },
      {
        path: 'fishcoreVid',
        loadComponent: () =>
          import('./pages/resources/fishcore - videos/fishcoreVid')
            .then(m => m.fishcoreVid)
      },
      {
        path: 'fishcorePub',
        loadComponent: () =>
          import('./pages/resources/fishcore publication/fishcorePub')
            .then(m => m.fishcorePUb)
      },
      {
        path: 'pressRelease',
        loadComponent: () =>
          import('./pages/resources/press release/pressRelease')
            .then(m => m.pressRelease)
      },
      {
        path: '**',
        loadComponent: () =>
          import('./shared/not-found/not-found')
            .then(m => m.NotFound)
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
