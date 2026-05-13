import {computed, inject, Injectable, LOCALE_ID, PLATFORM_ID, signal} from '@angular/core';
import {isPlatformBrowser} from '@angular/common';
import {UserProfile} from './models/app.model';
import {getUserProfile} from './global.functions';

@Injectable({
    providedIn: 'root',
})
export class GlobalVariables {

    public locale = inject(LOCALE_ID);
    public platformId = inject(PLATFORM_ID);
    public isBrowser = isPlatformBrowser(this.platformId);

    public host = this.isBrowser ? window.location.hostname : undefined; // ex: 192.168.1.25 si vous ouvrez http://192.168.1.25:4200
    public apiPort = (this.host ?? '').lastIndexOf('smac-pilote.onrender.com') >= 0  ? '' : ':8080';
    public protocol = this.isBrowser ? window.location.protocol : 'http:'; // http: ou https:
    public base_url = `${this.protocol}//${this.host}${this.apiPort}`;

    protected USER_PROFILE = signal({} as UserProfile)

    set userProfile(userProfile: UserProfile) {
        this.USER_PROFILE.set(userProfile);
    }

    get userProfile() {
        if (this.USER_PROFILE().matricule)
            return this.USER_PROFILE();
        return getUserProfile()
    }

    getUserProfile() {
        return computed(() => this.userProfile)
    }
}

export const API_PORT = 8080;
export const API_PROTOCOL = 8080;
