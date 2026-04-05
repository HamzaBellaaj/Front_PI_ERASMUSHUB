import { Routes } from '@angular/router';
import { ClientComponent } from './client/client';

export const routes: Routes = [
    {
        path: '',
        redirectTo: '/client/candidat',
        pathMatch: 'full'
    },
    {
        path: 'client',
        component: ClientComponent,
        children: [
            {
                path: '',
                redirectTo: 'candidat',
                pathMatch: 'full'
            },
            {
                path: 'candidat',
                loadChildren: () => import('./client/client.routes').then(m => m.CLIENT_ROUTES)
            },
            {
                path: 'responsable',
                loadChildren: () => import('./client/responsable.routes').then(m => m.RESPONSABLE_ROUTES)
            },
            {
                path: 'coordinateur',
                loadChildren: () => import('./client/coordinateur.routes').then(m => m.COORDINATEUR_ROUTES)
            }
        ]
    },
    {
        path: '**',
        redirectTo: '/client/candidat'
    }
];
