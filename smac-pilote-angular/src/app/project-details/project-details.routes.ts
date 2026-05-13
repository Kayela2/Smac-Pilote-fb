import {Routes} from '@angular/router';
import {ProjectDetails} from './project-details';

export const routes: Routes = [
    {
        path: '',
        component: ProjectDetails,
        children: [
            {
                path: '',
                redirectTo: 'informations',
                pathMatch: 'full'
            }, {
                path: 'informations',
                title: 'SMAC PILOTE | Project Informations',
                loadComponent: () => import('./project-informations/project-informations').then(m => m.ProjectInformations)
            }, {
                path: 'site-monitoring',
                title: 'SMAC PILOTE | Project Site Monitoring',
                loadComponent: () => import('./project-site-monitoring/project-site-monitoring').then(m => m.ProjectSiteMonitoring)
            }, {
                path: 'financial-monitoring',
                title: 'SMAC PILOTE | Project Financial Monitoring',
                loadComponent: () => import('./project-financial-monitoring/project-financial-monitoring').then(m => m.ProjectFinancialMonitoring)
            }, {
                path: 'guarantee',
                title: 'SMAC PILOTE | Project Guarantee',
                loadComponent: () => import('./project-guarantee/project-guarantee').then(m => m.ProjectGuarantee)
            }
        ]
    }, {
        path: '**',
        redirectTo: '/project-details/:id/informations',
        pathMatch: 'full'
    }
];
