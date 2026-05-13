import {Routes} from '@angular/router';
import {Auth} from './auth';

export const routes: Routes = [
    {
        path: '',
        component: Auth,
        children: [
            {
                path: '',
                redirectTo: 'signin',
                pathMatch: 'full'
            }, {
                path: 'signin',
                title: 'SMAC PILOTE | Connexion',
                loadComponent: () => import('./signin/signin').then(m => m.Signin)
            }
        ]
    }, {
        path: '**',
        redirectTo: '/auth/signin',
        pathMatch: 'full'
    }
];
