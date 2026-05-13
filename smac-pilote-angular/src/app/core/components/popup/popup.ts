import {Component, inject, Input, OnInit} from '@angular/core';
import {DIALOG_DATA, DialogRef} from '@angular/cdk/dialog';

@Component({
    selector: 'app-popup',
    standalone: true,
    imports: [],
    templateUrl: './popup.html',
    styleUrl: './popup.scss'
})
export class Popup implements OnInit {

    @Input() message: string = '';
    protected readonly closed = closed;
    private dialogRef = inject(DialogRef, {optional: true});
    private dialogData = inject(DIALOG_DATA, {optional: true});

    ngOnInit(): void {
        // If dialog data is provided, use it to set the loading property
        if (this.dialogData) {
            if (this.dialogData.message !== undefined) {
                this.message = this.dialogData.message;
            }
        }
    }

    protected closeModal() {
        this.dialogRef?.close();
    }
}
