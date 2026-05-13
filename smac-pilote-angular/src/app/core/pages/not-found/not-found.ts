import {Component, inject} from '@angular/core';
import {AppRoutePaths} from '../../models/app.types';
import {Router, RouterLink} from '@angular/router';
import {Location} from '@angular/common';

@Component({
    selector: 'app-not-found',
    imports: [
        RouterLink
    ],
    templateUrl: './not-found.html',
    styleUrl: './not-found.scss'
})
export class NotFound {

    language: string | undefined = navigator.language || 'en-US';
    private router: Router = inject(Router);
    private location: Location = inject(Location);

    navigate(path: AppRoutePaths) {
        this.router.navigate([path]).then(r => console.log('path: ', path, 'navigated', r));
    }

    protected back() {
        if (window.history.length > 1) {
            this.location.back();
            return;
        }
        this.navigate('dashboard');
    }
}
