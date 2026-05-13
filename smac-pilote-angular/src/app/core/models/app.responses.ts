import {MessageType} from './app.types';
import {UserProfile} from './app.model';

export interface Responses {
    data: any;
    message: string;
    type: MessageType;
}

export interface SuccessResponse extends Responses {
    type: 'SUCCESS';
}

export interface WarningResponse extends Responses {
    type: 'WARNING';
}

export interface InfoResponse extends Responses {
    type: 'INFO';
}

export interface ErrorResponse extends Responses {
    type: 'ERROR';
}

export interface AuthResponse {
    token: string;
    refreshToken: string;
    user: UserProfile;
}
