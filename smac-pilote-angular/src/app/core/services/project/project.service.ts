import {inject, Injectable} from '@angular/core';
import {HttpClient, HttpErrorResponse} from '@angular/common/http';
import {Observable, tap, throwError} from 'rxjs';
import {GlobalVariables} from '../../global.variables';
import {Responses} from '../../models/app.responses'
import {UUID} from 'node:crypto';

@Injectable({
    providedIn: 'root',
})
export class ProjectService {

    private http = inject(HttpClient)
    private param = inject(GlobalVariables)

    private base_url = `${this.param.base_url}/api/v1/project`;

    getProjects(queryParam?: Record<string, string | number | boolean | ReadonlyArray<string | number | boolean>>): Observable<Responses> {
        return this.http.get<Responses>(this.base_url + '/get/all', {params: queryParam}).pipe(
            tap((data) => console.log('[GetProjects::data]: ', data)),
            // catchError(this.handleError)
        );
    }

    getProject(projectId: UUID): Observable<Responses> {
        return this.http.get<Responses>(this.base_url + '/get/id/' + projectId).pipe(
            tap((data) => console.log('[GetProject::data]: ', data))
            // catchError(this.handleError)
        );
    }

    getProjectsStakeholders(projectId: UUID): Observable<Responses> {
        return this.http.get<Responses>(this.base_url + `/get/${projectId}/stake-holders-2`).pipe(
            tap((data) => console.log('[GetProjectsStakeholders::data]: ', data)),
            // catchError(this.handleError)
        );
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
