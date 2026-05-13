import {ChangeDetectorRef, Component, computed, inject, OnInit, Signal, signal} from '@angular/core';
import {Task} from '../core/models/app.model';
import {TaskService} from '../core/services/task/task.service';
import {HttpErrorResponse} from '@angular/common/http';
import {QueryParam} from '../core/models/app.types';
import {MatSort, MatSortHeader, Sort} from '@angular/material/sort';
import {compare} from '../core/global.functions';

@Component({
    selector: 'app-my-tasks',
    standalone: true,
    imports: [MatSort, MatSortHeader],
    templateUrl: './my-tasks.html',
    styleUrl: './my-tasks.scss',
})
export class MyTasks implements OnInit {

    private taskService = inject(TaskService);
    private cd = inject(ChangeDetectorRef, {optional: false});
    protected totalPages = signal<number>(1);
    protected page = signal<number>(0);
    protected size = signal<number>(10);
    private queryParam: Signal<QueryParam> = computed(() => ({page: this.page(), size: this.size(), sort: `${this.sort().active},${this.sort().direction}`}))
    // private queryParam: Signal<QueryParam> = computed(() => ({page: this.page(), size: this.size()}))

    protected tasks = signal([] as Array<Task>);
    private sort = signal({active: 'site', direction: 'asc'});
    protected sortedTasks = computed(() => {
        const data = [...this.tasks()];
        const sortConfig = this.sort();

        if (!sortConfig.active || sortConfig.direction === '') {
            return data;
        }

        return data.sort((a, b) => {
            const isAsc = sortConfig.direction === 'asc';
            switch (sortConfig.active) {
                case 'site':
                    return compare(<string>a.site, <string>b.site, isAsc);
                case 'anomalyRef':
                    return compare(<string>a.anomalyRef, <string>b.anomalyRef, isAsc);
                case 'correctiveAction':
                    return compare(<string>a.correctiveAction, <string>b.correctiveAction, isAsc);
                case 'responsible':
                    return compare(<string>a.responsible, <string>b.responsible, isAsc);
                case 'dueDate':
                    return compare(<string>a.dueDate.toLocaleDateString(), <string>b.dueDate.toLocaleDateString(), isAsc);
                case 'status':
                    return compare(<string>a.status, <string>b.status, isAsc);
                default:
                    return 0;
            }
        });
    });

    ngOnInit(): void {
        this.loadTasks();
        this.cd.detectChanges();
    }

    loadTasks(): void {
        this.taskService.getTasks(this.queryParam()).subscribe({
            next: response => {
                this.tasks.set(response.data.content.map((taskData: Task) => Object.assign(new Task(), taskData)));
                this.totalPages.set(response.data.page.totalPages);
            },
            error: (err: HttpErrorResponse) => console.error('error: ', {status: err.status, message: err.message})
        });
    }

    protected goToPreviousPage() {
        this.page.set(this.page()-1);
        console.log("Prev Page")

        this.loadTasks();
        this.cd.detectChanges();
    }

    protected goToNextPage() {
        this.page.set(this.page()+1);
        console.log("Next Page")

        this.loadTasks();
        this.cd.detectChanges();
    }

    protected goToFirst() {
        this.page.set(0);
        console.log("Prev Page")

        this.loadTasks();
        this.cd.detectChanges();
    }

    protected goToLast() {
        this.page.set(this.totalPages()-1);
        console.log("Prev Page")

        this.loadTasks();
        this.cd.detectChanges();
    }

    protected sortData(sort: Sort) {
        this.sort.set(sort);
        this.loadTasks();
    }
}
