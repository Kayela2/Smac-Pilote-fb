// Helper pour formater une date au format requis par <input type="date"> (local, sans décalage UTC)
import {UserProfile} from './models/app.model';
import {Role} from './models/app.enum';
import {assertInInjectionContext, ElementRef, inject, PLATFORM_ID} from '@angular/core';
import {isPlatformBrowser} from '@angular/common';

export function formatDateForInput(date: Date | string | undefined): string {
    if (!date) return '';
    const d = typeof date === 'string' ? new Date(date) : date;
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

export function getUserProfile(): UserProfile {
    if (typeof sessionStorage === 'undefined') return new UserProfile();

    return Object.assign(new UserProfile(), {
        firstName: <string>sessionStorage.getItem('firstName'),
        lastName: <string>sessionStorage.getItem('lastName'),
        matricule: Number(sessionStorage.getItem('matricule')),
        profilePicture: <string | null>sessionStorage.getItem('profile-picture'),
        role: <Role>sessionStorage.getItem('role')
    });
}

export const isPlatformWebFunction = () => {
    const platformId = inject(PLATFORM_ID);
    return isPlatformBrowser(platformId)
}

export function injectNativeElement<T extends Element>(): T {
    assertInInjectionContext(injectNativeElement);
    return inject(ElementRef).nativeElement;
}

export function compare(a: number | string, b: number | string, isAsc: boolean) {
    return (a < b ? -1 : 1) * (isAsc ? 1 : -1);
}

export function formatDateV2(date: Date | string | number | undefined | null) {
    if (date == undefined || date == '')
        return null
    return new Date(date).toLocaleDateString('fr-FR', {year: 'numeric', month: '2-digit', day: '2-digit'});
}
