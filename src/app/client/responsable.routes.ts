import { Routes } from '@angular/router';
import { HomeResponsable } from './responsable/home/home';
import { Dashboard } from './responsable/dashboard/dashboard';
import { Candidatures } from './responsable/candidatures/candidatures';
import { Decisions } from './responsable/decisions/decisions';
import { DetailCandidature } from './responsable/detail-candidature/detail-candidature';
import { Entretiens } from './responsable/entretiens/entretiens';

export const RESPONSABLE_ROUTES: Routes = [
  {
    path: '',
    component: HomeResponsable,
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },
      {
        path: 'dashboard',
        component: Dashboard
      },
      {
        path: 'candidatures',
        component: Candidatures
      },
      {
        path: 'candidatures/:id',
        component: DetailCandidature
      },
      {
        path: 'decisions',
        component: Decisions
      },
      {
        path: 'entretiens',
        component: Entretiens
      }
    ]
  }
];
