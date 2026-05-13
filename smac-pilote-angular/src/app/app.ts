import {ChangeDetectorRef, Component, inject, OnInit, signal} from '@angular/core';
import {IsActiveMatchOptions, Router, RouterOutlet} from '@angular/router';
import {APP_NAME, AppRoutePaths} from './core/models/app.types';
import {ReactiveFormsModule} from '@angular/forms';
import {NgOptimizedImage} from '@angular/common';
import {GlobalVariables} from './core/global.variables';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [RouterOutlet, ReactiveFormsModule, NgOptimizedImage],
    templateUrl: './app.html',
    styleUrl: './app.scss'
})
export class App implements OnInit {

    protected AppName = signal(APP_NAME);
    protected AppTitle = signal('Mes Chantiers');
    private router: Router = inject(Router);
    private global = inject(GlobalVariables);
    protected userProfile = this.global.getUserProfile();

    ngOnInit(): void {
        console.log("User Profile: ", this.userProfile());
    }

    navigate(path: AppRoutePaths) {
        switch (path) {
            case "dashboard":
                this.AppTitle.set('Mes Chantiers');
                break;
            case "my-tasks":
                this.AppTitle.set('Mes Actions');
                break;
            case "planning":
                this.AppTitle.set('Planning');
                break;
        }
        this.router.navigate([path]).then(r => console.log('path: ', path, 'navigated', r));
    }

    isActiveRoute(path: AppRoutePaths, param: Partial<IsActiveMatchOptions> = {paths: 'exact', queryParams: 'exact', fragment: 'ignored', matrixParams: 'ignored'}): boolean {
        return this.router.isActive(path, param) || (path === 'dashboard' && this.router.isActive('project-details', {paths: 'subset', queryParams: 'subset', fragment: 'ignored', matrixParams: 'ignored'}));
    }

    isAuthRoute(): boolean {
        return this.isActiveRoute('authentication/signin', {paths: 'exact', queryParams: 'exact', fragment: 'ignored', matrixParams: 'ignored'})
    }

    isNotFoundRoute(): boolean {
        return this.isActiveRoute('not-found', {paths: 'exact', queryParams: 'exact', fragment: 'ignored', matrixParams: 'ignored'})
    }
}
