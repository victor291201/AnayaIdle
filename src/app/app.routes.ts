import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Anaya Edile — Costruzioni e ristrutturazioni in tutta Italia',
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
  },
  {
    path: 'chi-siamo',
    title: 'Chi siamo — Anaya Edile',
    loadComponent: () => import('./pages/about/about').then((m) => m.About),
  },
  {
    path: 'servizi',
    title: 'Servizi — Anaya Edile',
    loadComponent: () => import('./pages/services/services').then((m) => m.ServicesPage),
  },
  {
    path: 'contatti',
    title: 'Contatti — Anaya Edile',
    loadComponent: () => import('./pages/contact/contact').then((m) => m.Contact),
  },
  { path: '**', redirectTo: '' },
];
