/*
 * Copyright (c) 2026, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

import {inject, Injectable} from '@angular/core';
import {HttpClient, HttpErrorResponse} from "@angular/common/http";
import {catchError, Observable, tap, throwError} from "rxjs";
import {GlobalVariables} from '../../global.variables';
import {Responses} from '../../models/app.responses';

@Injectable({
    providedIn: 'root'
})
export class MetaDatasService {
    private http = inject(HttpClient);
    private param = inject(GlobalVariables);

    private base_url = `${this.param.base_url}/api/v1/meta-data/`;

    constructor() {
    }

    getRequestHeaders(): Observable<Responses> {
        return this.http.get<Responses>(this.base_url + 'get/headers').pipe(
            tap((data) => console.log('data: ', data)),
            catchError(this.handleError)
        )
    }

    getClientIpAddress(): Observable<Responses> {
        return this.http.get<Responses>(this.base_url + 'get/ip').pipe(
            tap((data) => console.log('data: ', data)),
            catchError(this.handleError)
        )
    }

    getServerIpAddress(): Observable<Responses> {
        return this.http.get<Responses>(this.base_url + 'get/server-ip').pipe(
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
