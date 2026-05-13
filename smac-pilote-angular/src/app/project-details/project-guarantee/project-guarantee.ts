import {Component, inject, OnInit} from '@angular/core';
import {PopupService} from '../../core/services/popup/popup.service';
import {UploadDocument} from '../../core/modals/upload-document/upload-document';

@Component({
    selector: 'app-project-guarantee',
    standalone: true,
    imports: [],
    templateUrl: './project-guarantee.html',
    styleUrl: './project-guarantee.scss',
})
export class ProjectGuarantee implements OnInit {

    private popup = inject(PopupService);

    ngOnInit(): void {
        // throw new Error("Method not implemented.");
    }

    openModal(title: string) {
        let dialogRef = this.popup.showAsPopup(UploadDocument, {
            data: {
                title: title,
                multiple: false,
                maxUploadCount: 1
            },
            disableClose: false,
            disableAnimations: false
        });
        dialogRef.closed.subscribe((files: FormData) => {
            if (files)
                console.log('Result Files: ', files.entries());
        });
    }

}
