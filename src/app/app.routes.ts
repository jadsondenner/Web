import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Interface Lab | Estudos de desenvolvimento web',
    loadComponent: () =>
      import('./studies/home/home').then((module) => module.HomePage),
  },
  {
    path: 'estudos/landing-page',
    title: 'Calma | Landing page',
    loadComponent: () =>
      import('./studies/landing-page/landing-page').then(
        (module) => module.LandingPage,
      ),
  },
  { path: '**', redirectTo: '' },
];
