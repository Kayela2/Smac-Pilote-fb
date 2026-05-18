import { UserProfile, ProjectStakeholders } from '@/types/models'
import { Role } from '@/types/enums'

export interface MockUser {
  matricule: number
  password: string
  profile: UserProfile
  token: string
}

export const MOCK_USERS: MockUser[] = [
  {
    matricule: 10001,
    password: 'pass01',
    token: 'mock-token-admin-10001',
    profile: {
      role: Role.ADMIN,
      matricule: 10001,
      lastName: 'Admin',
      firstName: 'Sudo',
      profilePicture: null,
    },
  },
  {
    matricule: 10002,
    password: 'pass02',
    token: 'mock-token-user-10002',
    profile: {
      role: Role.USER,
      matricule: 10002,
      lastName: 'User',
      firstName: 'John',
      profilePicture: null,
    },
  },
  {
    matricule: 10003,
    password: 'pass03',
    token: 'mock-token-user-10003',
    profile: {
      role: Role.USER,
      matricule: 10003,
      lastName: 'Doe',
      firstName: 'Jane',
      profilePicture: null,
    },
  },
  {
    matricule: 10004,
    password: 'pass04',
    token: 'mock-token-user-10004',
    profile: {
      role: Role.USER,
      matricule: 10004,
      lastName: 'Smith',
      firstName: 'Will',
      profilePicture: null,
    },
  },
  {
    matricule: 10005,
    password: 'pass05',
    token: 'mock-token-user-10005',
    profile: {
      role: Role.USER,
      matricule: 10005,
      lastName: 'Brown',
      firstName: 'Chris',
      profilePicture: null,
    },
  },
]

export const MOCK_STAKEHOLDERS: ProjectStakeholders[] = [
  {
    projectID: 101,
    typePole: 'ECONOMISTE',
    numSAP: 100001,
    fullName: 'Jean-Marc Lefebvre',
    mail: 'jm.lefebvre@ecobat-conseil.fr',
    phone: '+33 1 42 61 00 11',
    address: '12 Rue de la Paix, 75002 Paris',
  },
  {
    projectID: 101,
    typePole: 'BUREAU DE CONTRÔLE',
    numSAP: 100002,
    fullName: 'SARL Bati-Contrôle',
    mail: 'contact@bati-controle.fr',
    phone: '+33 4 72 10 30 40',
    address: '8 Avenue de la République, 69003 Lyon',
  },
  {
    projectID: 101,
    typePole: 'OPX',
    numSAP: 100003,
    fullName: 'Claire Vallet',
    mail: 'c.vallet@opx-ingenierie.com',
    phone: '+33 5 56 01 22 33',
    address: '45 Rue de la Victoire, 33000 Bordeaux',
  },
  {
    projectID: 101,
    typePole: 'COORDINATEUR',
    numSAP: 100004,
    fullName: 'Cabinet Pierre Durand',
    mail: 'p.durand@coordination-securite.fr',
    phone: '+33 1 53 40 15 15',
    address: '102 Boulevard Haussmann, 75008 Paris',
  },
  {
    projectID: 101,
    typePole: 'ENTREPRISE GENERALE',
    numSAP: 100007,
    fullName: 'Eiffage Construction',
    mail: 'contact@eiffage-construction.com',
    phone: '+33 1 34 65 00 00',
    address: '11 Place de l\'Europe, 78140 Vélizy-Villacoublay',
  },
  {
    projectID: 101,
    typePole: 'MOE EXE',
    numSAP: 100006,
    fullName: 'Architecture & Exécution',
    mail: 'etudes@archiexec.fr',
    phone: '+33 2 40 12 34 56',
    address: '22 Rue des Capucins, 44000 Nantes',
  },
]
