import {ChangeDetectorRef, Component, computed, inject, OnInit, signal} from '@angular/core';
import {ActivatedRoute, Router, RouterOutlet} from '@angular/router';
import {ProjectDetailsRoutePaths} from '../core/models/app.types';
import {ProjectService} from '../core/services/project/project.service';
import {Project, ProjectStakeholders} from '../core/models/app.model';
import {HttpErrorResponse} from '@angular/common/http';
import {UUID} from 'node:crypto';
import {formatDateV2} from '../core/global.functions';

@Component({
    selector: 'app-project-details',
    standalone: true,
    imports: [
        RouterOutlet
    ],
    templateUrl: './project-details.html',
    styleUrl: './project-details.scss',
})
export class ProjectDetails implements OnInit {

    private cd = inject(ChangeDetectorRef, {optional: false});
    private router: Router = inject(Router);
    private activatedRoute: ActivatedRoute = inject(ActivatedRoute);
    private projectService = inject(ProjectService);
    protected project = signal({} as Project);

    private projectID!: UUID;
    protected projectStakeholders = signal<Array<ProjectStakeholders>>([])
    protected projectDetailsSupplement = computed(() => ({
        generalEnterprise: this.projectStakeholders().find(s => s.typePole == 'ENTREPRISE GENERALE')?.fullName ?? 'N/A',
        economist: this.projectStakeholders().find(s => s.typePole == 'ECONOMISTE')?.fullName ?? 'N/A'
    }))

    ngOnInit(): void {
        this.projectID = this.activatedRoute.snapshot.paramMap.get('id') as UUID;
        this.loadProject(this.projectID);
        this.loadProjectSH(this.projectID);
        console.log('project: ', this.project());
    }

    navigate(path: ProjectDetailsRoutePaths) {
        this.router.navigate([path], {relativeTo: this.activatedRoute}).then(r => console.log('path: ', path, 'navigated', r));
    }

    isActiveRoute(path: ProjectDetailsRoutePaths): boolean {
        return this.router.isActive(`project-details/${this.projectID}/${path}`, {
            paths: 'exact',
            queryParams: 'exact',
            fragment: 'ignored',
            matrixParams: 'ignored'
        })
    }

    loadProject(projectId: UUID): void {
        this.projectService.getProject(projectId).subscribe({
            next: response => {
                this.project.set(response.data as Project);
                this.cd.detectChanges();
            },
            error: (err: HttpErrorResponse) => {
                console.error('error: ', {status: err.status, message: err.message})
                if (err.status === 404)
                    this.router.navigate(['not-found']).then(r => console.log('path: ', 'not-found', 'navigated', r));

            }
        });
    }

    loadProjectSH(projectId: UUID): void {
        this.projectService.getProjectsStakeholders(projectId).subscribe({
            next: response => {
                this.projectStakeholders.set(response.data as Array<ProjectStakeholders>)
                this.cd.detectChanges();
            },
            error: (err: HttpErrorResponse) => {
                console.error('error: ', {status: err.status, message: err.message})
                if (err.status === 404)
                    this.router.navigate(['not-found']).then(r => console.log('path: ', 'not-found', 'navigated', r));

            }
        });
    }

    protected formatDate = (date: Date | string | number | undefined | null)=> formatDateV2(date)

}
