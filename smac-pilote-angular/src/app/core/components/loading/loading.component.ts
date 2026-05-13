import {Component, inject, Input, OnInit} from '@angular/core';
import {DIALOG_DATA, DialogRef} from "@angular/cdk/dialog";
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';

@Component({
    selector: 'app-loading',
    standalone: true,
    imports: [
        MatProgressSpinnerModule
    ],
    templateUrl: './loading.component.html',
    styleUrl: './loading.component.scss'
})
export class LoadingComponent implements OnInit {
    @Input() loading: Boolean = true;
    @Input() message: string = '';
    private dialogRef = inject(DialogRef, {optional: true});
    private dialogData = inject(DIALOG_DATA, {optional: true});

    ngOnInit(): void {
        // If dialog data is provided, use it to set the loading property
        if (this.dialogData) {
            if (this.dialogData.loading !== undefined) {
                this.loading = this.dialogData.loading;
            }
            if (this.dialogData.message !== undefined) {
                this.message = this.dialogData.message;
            }
        }
    }

    protected closeModal() {
        this.dialogRef?.close();
    }
}
