import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    'path': 'landing-page',
    loadComponent: () => import('../app/pages/landing-page/landing-page').then(m => m.LandingPage)
  },
  {
    'path': 'dashboard',
    loadComponent: () => import('../app/pages/dashboard/dashboard').then(m => m.Dashboard)
  },
  {
    path: 'auth/log-in',
    loadComponent: () => import('../app/pages/auth/auth').then(m => m.Auth),
    data: { mode: 'login' }
  },
  {
    path: 'auth/sign-up',
    loadComponent: () => import('../app/pages/auth/auth').then(m => m.Auth),
    data: { mode: 'signup' }
  },
  {
    'path': 'interview',
    loadComponent: () => import('../app/pages/interview/interview').then(m => m.Interview)
  },
  {
    'path': 'interview-history',
    loadComponent: () => import('../app/pages/interview-history/interview-history').then(m => m.InterviewHistory)
  },
  {
    'path': 'create-interview',
    loadComponent: () => import('../app/pages/create-interview/create-interview').then(m => m.CreateInterview)
  },
  {
    'path': '',
    redirectTo: 'landing-page',
    pathMatch: 'full'
  }
];
