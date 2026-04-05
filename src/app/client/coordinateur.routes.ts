import { Routes } from '@angular/router';
import { HomeCoordinateur } from './coordinateur/home/home';
import { DashboardComponent } from './coordinateur/pages/dashboard/dashboard.component';
import { SupervisionComponent } from './coordinateur/pages/supervision/supervision.component';
import { ReportsComponent } from './coordinateur/pages/reports/reports.component';
import { ApplicationDetailComponent } from './coordinateur/pages/application-detail/application-detail.component';

export const COORDINATEUR_ROUTES: Routes = [
  {
    path: '',
    component: HomeCoordinateur,
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },
      {
        path: 'dashboard',
        component: DashboardComponent
      },
      {
        path: 'supervision',
        component: SupervisionComponent
      },
      {
        path: 'supervision/:id',
        component: ApplicationDetailComponent
      },
      {
        path: 'rapports',
        component: ReportsComponent
      }
    ]
  }
];
