import {Routes} from '@angular/router';

export const routes: Routes = [
    {
        path: 'dashboard',
        title: 'SMAC PILOTE | Dashboard',
        loadComponent: () => import('./dashboard/dashboard').then(m => m.Dashboard)
        // canActivate: [loadingGuard]
    },
    {
        path: 'project-details/:id',
        title: 'SMAC PILOTE | Project Details',
        loadChildren: () => import('./project-details/project-details.routes').then(m => m.routes)
    },
    {
        path: 'authentication',
        title: 'SMAC PILOTE | Authentication',
        loadChildren: () => import('./auth/auth.routes').then(m => m.routes)
    },
    {
        path: 'my-tasks',
        title: 'SMAC PILOTE | My Tasks',
        loadComponent: () => import('./my-tasks/my-tasks').then(m => m.MyTasks)
    },
    {
        path: 'planning',
        title: 'SMAC PILOTE | Planning',
        loadComponent: () => import('./planning/planning').then(m => m.Planning)
    },
    {
        path: 'not-found',
        title: 'SMAC PILOTE | Not found',
        loadComponent: () => import('./core/pages/not-found/not-found').then(m => m.NotFound)
    },
    {
        path: 'examples/pdf-viewer',
        title: 'SMAC PILOTE | Example Pdf Viewer',
        loadComponent: () => import('./examples/example-pdf-viewer/example-pdf-viewer.component').then(m => m.ExamplePdfViewerComponent)
    },
    {
        path: 'examples',
        redirectTo: 'examples/pdf-viewer',
        pathMatch: "full"
    },
    {
        path: '',
        redirectTo: 'authentication',
        pathMatch: 'full'
    },
    {
        path: '**',
        redirectTo: 'not-found',
        pathMatch: "prefix"
    }
];
