import {ChangeDetectorRef, Component, inject, OnInit, signal} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {Project, ProjectStakeholders} from '../../core/models/app.model';
import {ProjectService} from '../../core/services/project/project.service';
import {HttpErrorResponse} from '@angular/common/http';
import {UUID} from 'node:crypto';

@Component({
    selector: 'app-project-informations',
    standalone: true,
    imports: [],
    templateUrl: './project-informations.html',
    styleUrl: './project-informations.scss',
})
export class ProjectInformations implements OnInit {

    private projectService = inject(ProjectService);
    private cd = inject(ChangeDetectorRef, {optional: false});
    private activatedRoute = inject(ActivatedRoute);
    private projectID!: UUID;
    protected project = signal({} as Project);
    protected projectStakeholders: Array<ProjectStakeholders> = []

    ngOnInit(): void {
        this.projectID = this.activatedRoute.parent?.snapshot.paramMap.get('id') as UUID;
        this.loadProject(this.projectID);
        this.loadProjectsStakeholders(this.projectID);
    }

    loadProjectsStakeholders(projectId: UUID): void {
        this.projectService.getProjectsStakeholders(projectId).subscribe({
            next: response => {
                if (response) this.projectStakeholders = response.data as Array<ProjectStakeholders>
                else this.projectStakeholders = []
                this.cd.detectChanges();
            },
            error: (err: HttpErrorResponse) => console.error('error: ', {status: err.status, message: err.message})
        });
    }

    loadProject(projectId: UUID): void {
        this.projectService.getProject(projectId).subscribe({
            next: response => {
                this.project.set(response.data as Project);
                this.cd.detectChanges();
            },
            error: (err: HttpErrorResponse) => console.error('error: ', {status: err.status, message: err.message})
        });
    }
}
