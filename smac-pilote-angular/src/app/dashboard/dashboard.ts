import {ChangeDetectorRef, Component, computed, ElementRef, inject, OnInit, Signal, signal, viewChild} from '@angular/core';
import {Router} from '@angular/router';
import {Project} from '../core/models/app.model';
import {ProjectService} from '../core/services/project/project.service';
import {HttpErrorResponse} from '@angular/common/http';
import {UUID} from 'node:crypto';
import {QueryParam} from '../core/models/app.types';
import {Dialog} from '@angular/cdk/dialog';
import {MatSort, MatSortHeader, Sort} from '@angular/material/sort';
import {compare, formatDateV2} from '../core/global.functions';
import {MatFormField, MatInput, MatLabel} from '@angular/material/input';
import {MatOption, MatSelect} from '@angular/material/select';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {DatePipe} from '@angular/common';

@Component({
    selector: 'app-dashboard',
    standalone: true,
    imports: [
        MatSort,
        MatSortHeader,
        MatFormField,
        MatLabel,
        MatSelect,
        MatOption,
        ReactiveFormsModule,
        MatInput
    ],
    templateUrl: './dashboard.html',
    styleUrl: './dashboard.scss'
})
export class Dashboard implements OnInit {

    private router: Router = inject(Router);
    private dialog = inject(Dialog);
    private fb = inject(FormBuilder);
    private projectService = inject(ProjectService);
    private cd = inject(ChangeDetectorRef, {optional: false});
    protected totalPages = signal<number>(1);
    protected page = signal<number>(0);
    protected size = signal<number>(10);
    private queryParam: Signal<QueryParam> = computed(() => ({page: this.page(), size: this.size(), sort: `${this.sort().active},${this.sort().direction}`}))
    protected filterForm!: FormGroup;

    private modalContainer = viewChild<ElementRef<HTMLDivElement>>('modalContainer');

    protected projects = signal([] as Array<Project>);
    private sort = signal({active: 'name', direction: 'asc'});
    protected sortedProjects = computed(() => {
        const data = [...this.projects()];
        const sortConfig = this.sort();

        if (!sortConfig.active || sortConfig.direction === '') {
            return data;
        }

        return data.sort((a, b) => {
            const isAsc = sortConfig.direction === 'asc';
            switch (sortConfig.active) {
                case 'name':
                    return compare(<string>a.name, <string>b.name, isAsc);
                case 'team':
                    return compare(<string>a.team, <string>b.team, isAsc);
                case 'progress':
                    return compare(<number>a.progress, <number>b.progress, isAsc);
                case 'end-date':
                    return compare(<string>a?.projectDetails?.expectedEndDate?.toLocaleDateString(), <string>b?.projectDetails?.expectedEndDate?.toLocaleDateString(), isAsc);
                case 'status':
                    return compare(<string>a.status, <string>b.status, isAsc);
                default:
                    return 0;
            }
        });
    });

    ngOnInit(): void {
        this.filterForm = this.fb.group({
            column: ['name', Validators.required],
            value: ['', Validators.required],
            direction: ['asc', Validators.required]
        })
        this.loadProjects();
        this.cd.detectChanges();
    }

    protected goToProjectDetails(id: UUID) {
        let path = 'project-details'
        console.log('id: ', id);

        this.router.navigate([path, id]).then(r => console.log('path: ', path, 'navigated', r));
    }

    loadProjects(): void {
        this.projectService.getProjects(this.queryParam()).subscribe({
            next: response => {
                this.projects.set(response.data.content.map((projectData: Project) => Object.assign(new Project(), projectData)));
                this.totalPages.set(response.data.page.totalPages);
            },
            error: (err: HttpErrorResponse) => console.error('error: ', {status: err.status, message: err.message})
        });
    }

    protected goToPreviousPage() {
        this.page.set(this.page() - 1);
        console.log("Prev Page")

        this.loadProjects();
        this.cd.detectChanges();
    }

    protected goToNextPage() {
        this.page.set(this.page() + 1);
        console.log("Next Page")

        this.loadProjects();
        this.cd.detectChanges();
    }

    protected goToFirst() {
        this.page.set(0);
        console.log("Prev Page")

        this.loadProjects();
        this.cd.detectChanges();
    }

    protected goToLast() {
        this.page.set(this.totalPages() - 1);
        console.log("Prev Page")

        this.loadProjects();
        this.cd.detectChanges();
    }

    protected sortData(sort: Sort) {
        this.sort.set(sort);
        if (sort.active != 'end-date') this.loadProjects();
    }

    protected formatDate = (date: Date | string | number | undefined | null)=> formatDateV2(date)

}
