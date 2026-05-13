import {
    ApplicationConfig,
    importProvidersFrom,
    provideBrowserGlobalErrorListeners,
    provideZoneChangeDetection
} from '@angular/core';
import {provideRouter} from '@angular/router';
import {GlobalVariables} from './core/global.variables'

import {routes} from './app.routes';
import {authInterceptor} from './core/interceptors/auth/auth.interceptor';
import {provideClientHydration, withEventReplay} from '@angular/platform-browser';
import {provideHttpClient, withInterceptors, withInterceptorsFromDi, withFetch} from '@angular/common/http';

export const appConfig: ApplicationConfig = {
    providers: [
        provideBrowserGlobalErrorListeners(),
        provideZoneChangeDetection({eventCoalescing: true}),
        provideRouter(routes), provideClientHydration(withEventReplay()),
        provideHttpClient(withInterceptorsFromDi(), withFetch()),
        importProvidersFrom(GlobalVariables),


        // importProvidersFrom(
        //     BrowserModule,
        //     BrowserAnimationsModule,
        //     ToastrModule.forRoot({
        //         timeOut: 5000,
        //         positionClass: 'toast-top-left',
        //         preventDuplicates: true
        //     }),
        //     NgxSpinnerModule.forRoot({type: 'ball-scale-multiple'})
        // ),
        // provideNoopAnimations(), provideAnimationsAsync(), provideToastr(),
        provideHttpClient(withInterceptors([/*spinnerInterceptor,*/ authInterceptor]))
    ]
};
