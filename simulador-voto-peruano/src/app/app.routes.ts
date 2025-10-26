import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/landing/home/home.component')
      .then(m => m.HomeComponent),
    title: 'Simulador de Voto Electoral 2026 - Inicio'
  },
  {
    path: 'cedula',
    loadComponent: () => import('./features/voting/candidate-list/candidate-list.component')
      .then(m => m.CandidateListComponent),
    title: 'Cédula de Sufragio Electoral 2026'
  },
  {
    path: 'resultado/:candidateId',
    loadComponent: () => import('./features/voting/vote-result/vote-result.component')
      .then(m => m.VoteResultComponent),
    title: 'Resultado de tu Voto - Simulador 2026'
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./features/dashboard/statistics/statistics.component')
      .then(m => m.StatisticsComponent),
    title: 'Estadísticas en Tiempo Real - Simulador 2026'
  },
  {
    path: '**',
    redirectTo: '/'
  }
];
