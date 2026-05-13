import {AfterViewInit, Component, ElementRef, inject, OnInit, signal, viewChild} from '@angular/core';
import {formatDate} from '@angular/common';
import {TaskService} from '../core/services/task/task.service';
import {Task} from '../core/models/app.model';
import {ProcessStatus} from '../core/models/app.enum';
import {DataToLoad1, DataToLoad2, gantt, Link} from 'dhtmlx-gantt';
import {GlobalVariables} from '../core/global.variables';

@Component({
    selector: 'app-planning',
    standalone: true,
    imports: [],
    templateUrl: './planning.html',
    styleUrl: './planning.scss',
})
export class Planning implements OnInit, AfterViewInit {
    private taskService = inject(TaskService);
    private global = inject(GlobalVariables);
    private ganttContainer = viewChild<ElementRef<HTMLDivElement>>('ganttContainer');

    tasks = signal([] as Array<Task>);

    private readonly statusProgressPercent: Record<ProcessStatus, number> = {
        [ProcessStatus.PLANNED]: 10,
        [ProcessStatus.NOT_STARTED]: 20,
        [ProcessStatus.INITIALIZED]: 35,
        [ProcessStatus.IN_PROGRESS]: 60,
        [ProcessStatus.PENDING]: 75,
        [ProcessStatus.COMPLETE]: 90,
        [ProcessStatus.ACCEPTED]: 100,
        [ProcessStatus.REFUSED]: 100,
        [ProcessStatus.CANCELED]: 100
    };

    ngOnInit(): void {
        if (this.global.isBrowser) {
            this.loadTasks();
        }
    }

    ngAfterViewInit(): void {
        if (this.global.isBrowser) {
            this.initializeGantt();
        }
    }

    private loadTasks(): void {
        this.taskService.getTasks().subscribe({
            next: (response) => {
                this.tasks.set(response.data.content.map((taskData: Task) => Object.assign(new Task(), taskData)));
                this.updateGanttData();
            },
            error: (error) => console.error('Error loading tasks:', error)
        });
    }

    private initializeGantt(): void {
        // Configure Gantt chart
        gantt.config.date_format = '%Y-%m-%d'; // '%d-%m-%Y';
        gantt.config['scale_unit'] = 'day';
        gantt.config['step'] = 1;
        gantt.config['date_scale'] = '%d %M';
        gantt.config['subscales'] = [
            {unit: 'month', step: 1, date: '%F %Y'}
        ];
        gantt.config.columns = [
            {name: 'task', label: 'Tâche', width: 200, tree: true},
            {name: 'responsible', label: 'Responsable', width: 120},
            {name: 'start_date', label: 'Début', width: 100, align: 'center'},
            {name: 'duration', label: 'Durée', width: 60, align: 'center'},
            {name: 'status', label: 'Statut', width: 100, align: 'center'}
        ];

        // Custom template for status colors
        gantt.templates.task_class = (start, end, task) => {
            return this.getStatusClass(task['statusEnum']);
        };

        gantt.init(this.ganttContainer()?.nativeElement ?? 'gantt-container');
        gantt.createDataProcessor(function (entity, action, data, id) {
            gantt.message(`${entity} - ${action}: ${id}`);
            console.log(`${entity} - ${action}: `, data);
        });
    }

    private updateGanttData(): void {
        const ganttData: DataToLoad1 | DataToLoad2 = {
            data: this.tasks().map((task, index) => ({
                id: task.id || index + 1,
                task: task.correctiveAction || 'Sans titre',
                text: `${task.progress ?? 0} %`, //task.correctiveAction || 'Sans titre',
                start_date: formatDate(task.dueDate, '%d-%m-%y', this.global.locale),
                duration: this.dateDiffInDays(task.startDate, task.dueDate), // Difference in days
                progress: this.getProgressRatioFromStatus(task.status),
                responsible: task.responsible,
                status: this.getStatusLabel(task.status),
                statusEnum: task.status
            })),
            // links: this.getTaskLinks(this.tasks)//[]
            links: []
        };

        gantt.clearAll();
        gantt.parse(ganttData);
    }

    private getProgressPercentFromStatus(status: ProcessStatus): number {
        return this.statusProgressPercent[status] ?? 0;
    }

    private getProgressRatioFromStatus(status: ProcessStatus): number {
        return this.getProgressPercentFromStatus(status) / 100;
    }

    private getStatusLabel(status: ProcessStatus): string {
        switch (status) {
            case ProcessStatus.INITIALIZED:
                return 'Initialisé';
            case ProcessStatus.IN_PROGRESS:
                return 'En cours';
            case ProcessStatus.NOT_STARTED:
                return 'Pas commencé';
            case ProcessStatus.PENDING:
                return 'En attente';
            case ProcessStatus.PLANNED:
                return 'Planifié';
            case ProcessStatus.COMPLETE:
                return 'Terminé';
            case ProcessStatus.ACCEPTED:
                return 'Accepté';
            case ProcessStatus.REFUSED:
                return 'Refusé';
            case ProcessStatus.CANCELED:
                return 'Annulé';
            default:
                return 'Inconnu';
        }
    }

    private getStatusClass(status: ProcessStatus): string {
        switch (status) {
            case ProcessStatus.COMPLETE:
                return 'gantt-task-complete';
            case ProcessStatus.IN_PROGRESS:
                return 'gantt-task-in-progress';
            case ProcessStatus.PENDING:
                return 'gantt-task-pending';
            default:
                return 'gantt-task-not-started';
        }
    }

    private dateDiffInDays(date1: Date, date2: Date): number {
        const diffTime = Math.abs(new Date(date2).getTime() - new Date(date1).getTime());
        return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    }

    private getTaskLinks(tasks: Array<Task>): Array<Link> {
        let parentChildTaskMap: Array<Link> = []
        tasks.forEach(task => {
            task.previous?.forEach(prev => parentChildTaskMap.push({
                source: prev.id,
                target: task.id,
                id: `${prev.id}:${task.id}`,
                type: ''
            }));
            /*if (task.children?.length > 0) {
                const firstChild: Task = task.children?.sort((a, b) => a.id < b.id)[0]
                parentChildTaskMap.push({
                    source: task.id,
                    target: firstChild.id,
                    id: `${prev.id}:${task.id}`,
                    type: ''
                });
            }*/

        })

        // for (let task of tasks) {
        // 	if (task.previous) {
        // 		const temp: Array<Link> = task.previous.map(prev => {source: prev.id; target: task.id})
        // 	}
        //     // parentChildTaskMap.push(task.previous?.map(prev => {source: prev.id; target: task.id}))
        // }
        return parentChildTaskMap;
    }
}
