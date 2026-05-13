import {PrerenderFallback, RenderMode, ServerRoute} from '@angular/ssr';

const getProjectParams = async (): Promise<Record<string, string>[]> => {
    // const ids = await inject(ProjectService).getAllProjectIds();
    const ids = ['1', '2', '3']; // replace with real data source
    return ids.map((id) => ({ id: String(id) }));
};

export const serverRoutes: ServerRoute[] = [
    {
        path: '**',
        renderMode: RenderMode.Prerender
    }, {
        path: 'project-details/:id',
        renderMode: RenderMode.Prerender,
        getPrerenderParams: getProjectParams,
        fallback: PrerenderFallback.Server
    }, {
        path: 'project-details/:id/informations',
        renderMode: RenderMode.Prerender,
        getPrerenderParams: getProjectParams,
        fallback: PrerenderFallback.Server
    }, {
        path: 'project-details/:id/site-monitoring',
        renderMode: RenderMode.Prerender,
        getPrerenderParams: getProjectParams,
        fallback: PrerenderFallback.Server
    }, {
        path: 'project-details/:id/financial-monitoring',
        renderMode: RenderMode.Prerender,
        getPrerenderParams: getProjectParams,
        fallback: PrerenderFallback.Server
    }, {
        path: 'project-details/:id/guarantee',
        renderMode: RenderMode.Prerender,
        getPrerenderParams: getProjectParams,
        fallback: PrerenderFallback.Server
    }
];
