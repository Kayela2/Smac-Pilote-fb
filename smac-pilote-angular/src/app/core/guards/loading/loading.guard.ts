import {CanActivateFn, Router} from '@angular/router';
import {inject, PLATFORM_ID} from "@angular/core";
import {isPlatformBrowser} from "@angular/common";
import {AuthService} from '../../services/auth/auth.service';
import {PopupService} from '../../services/popup/popup.service';
import {LoadingComponent} from '../../components/loading/loading.component';

export const loadingGuard: CanActivateFn = (route, state) => {

    const router = inject(Router);
    const auth = inject(AuthService);
    const platformId = inject(PLATFORM_ID);
    const popupService = inject(PopupService);

    const navigateToAuth = () => {
        setTimeout(() => {
            dialogRef.close();
            router.navigateByUrl("authentication").then(r => console.info(`navigateByUrl: `, router.url, ` state: `, r));
        }, 3000);
    }

    const dialogRef = popupService.showAsPopup(LoadingComponent, {
        disableClose: true, // Prevent user from closing the dialog
        //data: { loading: true, message: 'Loading...' },
    });


    // Check if we're in a browser environment before accessing localStorage
    let token = null;
    if (isPlatformBrowser(platformId)) token = sessionStorage.getItem('authToken');

    // // debugger;
    // if (token) {
    //     // debugger;
    //     auth.checkTokenValidity(token).subscribe({
    //         next: (response: Responses) => {
    //             console.log(`data-res: `, response);
    //             if (!response.data) {
    //                 console.log("Navigate to auth 1")
    //                 navigateToAuth();
    //             }
    //             dialogRef.close();
    //             return true;
    //         },
    //         error: (err: Error) => {
    //             console.log("error err", err);
    //             console.log("Navigate to auth 2")
    //             navigateToAuth();
    //         }
    //     });
    // } else {
    //     console.log("Navigate to auth 3")
    //     navigateToAuth();
    // }
    return true;
}
