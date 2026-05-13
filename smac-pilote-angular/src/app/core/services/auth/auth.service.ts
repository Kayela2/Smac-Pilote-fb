import {inject, Injectable} from '@angular/core';
import {HttpClient, HttpErrorResponse} from '@angular/common/http';
import {catchError, Observable, tap, throwError} from 'rxjs';
import {Responses} from '../../models/app.responses';
import {AuthRequest, RegisterRequest} from '../../models/app.request';
import {GlobalVariables} from '../../global.variables';

@Injectable({
    providedIn: 'root',
})
export class AuthService {

    private http = inject(HttpClient)
    private param = inject(GlobalVariables)

    private base_url = `${this.param.base_url}/api/v1/auth`;

    authenticate(authRequest: AuthRequest): Observable<Responses> {
        return this.http.post<Responses>(this.base_url + '/authenticate', authRequest //, { withCredentials: true,  // Important pour les cookies ! observe: 'response'     // Pour observer la réponse complète}
            ).pipe(
                tap((data) => console.log('data: ', data)),
                catchError(this.handleError)
            );
    }

    register(registerRequest: RegisterRequest): Observable<Response> {
        return this.http.post<Response>(this.base_url + '/register', registerRequest).pipe(
            tap((data) => console.log('data: ', data)),
            catchError(this.handleError)
        );
    }

    registerMass(request: Array<RegisterRequest>): Observable<Response> {
        return this.http.post<Response>(this.base_url + '/register', request).pipe(
            tap((data) => console.log('data: ', data)),
            catchError(this.handleError)
        );
    }

    checkTokenValidity(token: string): Observable<Responses> {
        return this.http.get<Responses>(this.base_url + '/check-token-validity/' + token).pipe(
            tap((data) => console.log('data: ', data)),
            catchError(this.handleError)
        )
    }

    logout(): Observable<Responses> {
        if (typeof sessionStorage != 'undefined') sessionStorage.clear();
        if (typeof localStorage != 'undefined') localStorage.clear();
        return this.http.get<Responses>(this.base_url + '/logout').pipe(
            tap((data) => console.log('data: ', data)),
            catchError(this.handleError)
        )
    }

    private handleError(error: HttpErrorResponse) {
        if (error.error instanceof Error) {
            console.error('An error has occured', error.error.message);
        } else {
            console.error(
                `Back error code: ${error.status}`,
                `Error body: ${error.error}`
            );
        }
        return throwError(() => 'Try again later please');
    }
}
