import {ChangeDetectorRef, Component, inject, OnInit} from '@angular/core';
import {DIALOG_DATA, DialogRef} from '@angular/cdk/dialog';

@Component({
  selector: 'app-upload-document',
  imports: [],
  templateUrl: './upload-document.html',
  styleUrl: './upload-document.scss',
})
export class UploadDocument implements OnInit {

    private dialogRef = inject(DialogRef, {optional: true});
    private dialogData = inject(DIALOG_DATA, {optional: true});
    private cd = inject(ChangeDetectorRef, {optional: false})

    protected title!: string;
    protected multiple: boolean = false;
    protected maxUploadCount: number = 1;
    protected previewUrl!: string | ArrayBuffer;
    protected selectedDocuments: Array<File> | null = null;

    ngOnInit(): void {// If dialog data is provided, use it to set the loading property
        if (this.dialogData) {
            // if (this.dialogData.multiple !== undefined)
            this.title = this.dialogData?.title ?? null
            this.multiple = this.dialogData?.multiple ?? false
            this.maxUploadCount = this.dialogData?.maxUploadCount ?? 1
        }
    }

    protected closeModal(result?: any) {
        this.dialogRef?.close(result);
    }

    protected uploadDocument(event: Event) {
        const fileInput = event.target as HTMLInputElement;
        if (fileInput.files && fileInput.files.length > 0) {
            this.selectedDocuments = Array.from(fileInput.files);

            console.log("File type: ", this.selectedDocuments.map(file => file.type).join("-"));
            if (this.selectedDocuments.map(file => file.type).filter(value => value !== 'application/pdf').length === 0) {
                const reader = new FileReader();
                reader.onload = () => {
                    this.previewUrl = reader.result ?? '/assets/icons/user.svg'
                    this.cd.detectChanges(); // FORCE CHANGE DETECTION
                    /*this.form.patchValue({
                        photo: reader.result
                    });*/
                }
                // reader.readAsDataURL(this.selectedDocuments);
                /*const MAX_MB = 10;
                if (this.selectedDocuments.size > MAX_MB * 1024 * 1024) {
                    this.popup.error(`File is larger than ${MAX_MB} MB`);
                    return;
                }*/

                /*
                this.studentService.changeProfilePicture(formData, this.currentStudent.id).subscribe({
                    next: response => {
                        console.log('response: ', response);
                        this.patchValues(response.data);
                    },
                    error: err => console.error('error: ', err.error)
                });*/
            } else {
                this.previewUrl = '/assets/icons/user.svg'
                this.cd.detectChanges(); // FORCE CHANGE DETECTION
                /*this.form.patchValue({
                    photo: null
                });*/
            }
        }

    }

    submitDocument(): void {
        let formData = new FormData();
        console.info('Selected Files: ', this.selectedDocuments);
        if (this.selectedDocuments) {
            for (let i = 0; i < this.selectedDocuments.length; i++) {
                formData.append(`file${i}`, this.selectedDocuments[i])
            }
            // this.selectedDocuments.forEach((file, index) => formData.append(`file${index}`, file));
            console.info('formDatas: ', formData);
            this.closeModal(formData);
        }
        // this.dialogRef?.close(result);
    }

    isReadyToSubmit(): boolean {
        return this.selectedDocuments !== null && this.selectedDocuments.length > 0;
    }
}
