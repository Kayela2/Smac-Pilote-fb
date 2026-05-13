/*
 * Copyright (c) 2025, Bruno NDUWARUGIRA.
 */

import {Role} from './app.enum';

export interface AuthRequest {
    login: string;
    password: string;
}

export interface RegisterRequest {
    username: string;
    password: string;
    role: Role;
}

export interface UpdatePasswordRequest {
    oldPassword: string;
    newPassword: string;
}
