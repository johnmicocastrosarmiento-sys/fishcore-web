import { Routes } from '@angular/router';
import { NotFound } from './shared/not-found/not-found';

export const routes: Routes = [

  {
    path: '',
    loadComponent: () =>
      import('./component/landing-page/landing-page')
        .then(m => m.LandingPage),
  },

  {
    path: 'login',
    loadComponent: () =>
      import('./component/login/login')
        .then(m => m.Login),
  },



  
  {
    path: 'admin',
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./component/admin/dashboard/dashboard')
            .then(m => m.Dashboard),
      },

    ],
  },

  {
    path: 'user',
    children: [

      {
        path: 'dashboard',
        loadComponent: () =>
          import('./component/user/dashboard/dashboard')
            .then(m => m.Dashboard),
      },

    ],
  },

  { path: 'unauthorized', component: NotFound }, 
    { path: '**', component: NotFound }

];