import {MarketType, ProjectStakeholderPole, ProjectStatusIcon, ProjectTechnicity, ProjectType} from './app.types';
import {ProcessStatus, Role} from './app.enum';
import {UUID} from 'node:crypto';

export class Project {
    id!: UUID;
    codeOTP!: number | null;
    name!: string | null;
    team!: string | null;
    client!: string | null;
    address!: string | null;
    progress!: number | null;
    status!: ProcessStatus;//ProjectStatus;

    projectDetails!: ProjectDetails;

    get icon(): ProjectStatusIcon {
        switch (this.status) {
            case ProcessStatus.INITIALIZED:
                return "initialise";
            case ProcessStatus.IN_PROGRESS:
                return "en-cours";
            case ProcessStatus.NOT_STARTED:
                return "pas-commence";
            case ProcessStatus.PENDING:
                return "en-attente";
            case ProcessStatus.PLANNED:
                return "planifie";
            case ProcessStatus.COMPLETE:
                return "termine";
            default:
                return "pas-commence";
        }
    }
}

export class ProjectDetails {
    id!: UUID;
    client!: string;
    finalClient!: string;
    address!: string;
    contact!: string;
    responsible!: string;
    architecturalDesign!: string;
    startDate!: Date;
    expectedEndDate!: Date;
    offerSubmissionDate!: Date;
    responseDeadline!: string;
    targetDateSMACWork!: Date;
    marketType!: MarketType;
    projectType!: ProjectType;
    siteVisit!: boolean;
    clusterQuote!: string;
    needDelegatedAuthority!: boolean;
    technicity!: ProjectTechnicity;
    linkToAo!: string | null;
    technicalDescription!: string | null;
}

export class ProjectStakeholders {
    projectID!: number;
    typePole!: ProjectStakeholderPole;
    numSAP!: number;
    fullName!: string;
    mail!: string;
    phone!: string;
    address!: string;
}

export class User {
    id!: UUID;
    matricule!: number;
    password!: string;
    lastName!: string;
    firstName!: string;
    role!: Role;
}

export class UserPhoto {
    id!: UUID | number;
    profilePicture!: string;
}

export class UserProfile {
    role!: Role;
    matricule!: number;
    lastName!: string;
    firstName!: string;
    profilePicture!: string | null;

    get profilePictureAlias(): string {
        return (this.firstName && this.lastName) ? `${this.firstName.charAt(0)}${this.lastName.charAt(0)}` : 'N/A';
    }
}

export class Task {
    id!: UUID;
    site!: string;
    anomalyRef!: string;
    correctiveAction!: string;
    responsible!: string;
    startDate!: Date;
    dueDate!: Date;
    progress!: number | null;
    status!: ProcessStatus;

    previous!: Array<Task> | null;
    children!: Array<Task> | null;
    childIndex!: number | null

    get icon(): ProjectStatusIcon {
        switch (this.status) {
            case ProcessStatus.INITIALIZED:
                return "initialise";
            case ProcessStatus.IN_PROGRESS:
                return "en-cours";
            case ProcessStatus.NOT_STARTED:
                return "pas-commence";
            case ProcessStatus.PENDING:
                return "en-attente";
            case ProcessStatus.PLANNED:
                return "planifie";
            case ProcessStatus.COMPLETE:
                return "termine";
            default:
                return "pas-commence";
        }
    }

    get isLeaf(): boolean {
        return this.children === null;
    }
}
