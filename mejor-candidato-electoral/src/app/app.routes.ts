import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/votar',
    pathMatch: 'full'
  },
  {
    path: 'votar',
    loadComponent: () => import('./features/voting/candidate-list/candidate-list.component')
      .then(m => m.CandidateListComponent),
    title: 'Simula tu voto - Elecciones Perú 2026'
  },
  {
    path: 'resultado/:candidateId',
    loadComponent: () => import('./features/voting/vote-result/vote-result.component')
      .then(m => m.VoteResultComponent),
    title: 'Resultado de tu voto - Simulador Perú 2026'
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./features/dashboard/statistics/statistics.component')
      .then(m => m.StatisticsComponent),
    title: 'Estadísticas en tiempo real - Simulador Perú 2026'
  },
  {
    path: '**',
    redirectTo: '/votar'
  }
];
