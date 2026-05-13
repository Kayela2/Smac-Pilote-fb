import {inject, Injectable} from '@angular/core';
import {HttpClient, HttpErrorResponse} from '@angular/common/http';
import {catchError, Observable, tap, throwError} from 'rxjs';
import {UUID} from 'node:crypto';
import {Responses} from '../../models/app.responses';
import {GlobalVariables} from '../../global.variables';

@Injectable({
    providedIn: 'root',
})
export class UserService {

    private http = inject(HttpClient)
    private param = inject(GlobalVariables)

    private base_url = `${this.param.base_url}/api/v1/auth`;

    getUsers(queryParam?: Record<string, string | number | boolean | ReadonlyArray<string | number | boolean>>): Observable<Responses> {
        return this.http.get<Responses>(this.base_url + '/get/all', {params: queryParam}).pipe(
            tap((data) => console.log(`[GetUsers::data]: `, data)),
            catchError(this.handleError)
        );
    }

    getUserPhoto(userId: UUID | number): Observable<Responses> {
        return this.http.get<Responses>('jsons/user.profile.pictures.json').pipe(
            tap((data) => console.log(`[GetUserPhotos::data]: `, data)),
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
