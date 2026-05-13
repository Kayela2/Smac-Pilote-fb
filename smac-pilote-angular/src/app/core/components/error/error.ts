/*
 * Copyright (c) 2025, Bruno NDUWARUGIRA. | GitHub Name: nduwarugirabruno
 */

import {Component, OnInit} from '@angular/core';

@Component({
    selector: 'app-error',
    standalone: true,
    imports: [],
    templateUrl: './404.html',
    styleUrl: './styles.scss'
})
export class Error implements OnInit {

    ngOnInit(): void {
        // throw new Error("Method not implemented.");
    }

}
