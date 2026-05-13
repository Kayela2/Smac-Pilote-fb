export enum Role {
    ADMIN_SUDO = 'ADMIN_SUDO',
    ADMIN = 'ADMIN',
    MANAGER_USERS = 'MANAGER_USERS',
    MANAGER_SECURITY = 'MANAGER_SECURITY',
    USER = 'USER'
}

export enum ProcessStatus {
    PLANNED = "Planifié",
    NOT_STARTED = "Pas commencé",
    INITIALIZED = "Initialisé",
    IN_PROGRESS = "En cours",
    PENDING = "En attente",
    COMPLETE = "Terminé",
    ACCEPTED = "Accepté",
    REFUSED = "Refusé",
    CANCELED = "Annulé"
}

export enum StakeholderPole {
    BUREAU_DE_CONTROLE = "BUREAU DE CONTRÔLE",
    OPX = "OPX",
    COORDINATEUR = "COORDINATEUR",
    DESTINATAIRE = "DESTINATAIRE",
    MOE_EXE = "MOE EXE",
    ENTREPRISE_GENERALE = "ENTREPRISE GENERALE",
    BE_ETUDES = "BE ETUDES",
    ECONOMISTE = "ECONOMISTE"
}
