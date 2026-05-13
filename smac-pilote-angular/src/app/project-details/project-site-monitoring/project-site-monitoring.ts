import {Component, OnInit} from '@angular/core';

@Component({
    selector: 'app-project-site-monitoring',
    standalone: true,
    imports: [],
    templateUrl: './project-site-monitoring.html',
    styleUrl: './project-site-monitoring.scss',
})
export class ProjectSiteMonitoring implements OnInit {

    private _phaseStep!: number;

    ngOnInit(): void {
        this.phaseStep = 1;
    }

    get phaseStep(): number {
        return this._phaseStep;
    }

    set phaseStep(value: number) {
        this._phaseStep = value;
    }

}
