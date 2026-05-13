import { ProcessStatus, Role } from './enums'
import { MarketType, ProjectStatusIcon, ProjectStakeholderPole, ProjectTechnicity, ProjectType } from './types'

export interface ProjectDetails {
  id: string
  client: string
  finalClient: string
  address: string
  contact: string
  responsible: string
  architecturalDesign: string
  startDate: string
  expectedEndDate: string
  offerSubmissionDate: string
  responseDeadline: string
  targetDateSMACWork: string
  marketType: MarketType
  projectType: ProjectType
  siteVisit: boolean
  clusterQuote: string
  needDelegatedAuthority: boolean
  technicity: ProjectTechnicity
  linkToAo: string | null
  technicalDescription: string | null
}

export interface Project {
  id: string
  codeOTP: number | null
  name: string | null
  team: string | null
  client: string | null
  address: string | null
  progress: number | null
  status: ProcessStatus
  projectDetails: ProjectDetails
}

export function getProjectIcon(status: ProcessStatus): ProjectStatusIcon {
  switch (status) {
    case ProcessStatus.INITIALIZED:
      return 'initialise'
    case ProcessStatus.IN_PROGRESS:
      return 'en-cours'
    case ProcessStatus.NOT_STARTED:
      return 'pas-commence'
    case ProcessStatus.PENDING:
      return 'en-attente'
    case ProcessStatus.PLANNED:
      return 'planifie'
    case ProcessStatus.COMPLETE:
      return 'termine'
    default:
      return 'pas-commence'
  }
}

export interface ProjectStakeholders {
  projectID: number
  typePole: ProjectStakeholderPole
  numSAP: number
  fullName: string
  mail: string
  phone: string
  address: string
}

export interface User {
  id: string
  matricule: number
  password: string
  lastName: string
  firstName: string
  role: Role
}

export interface UserPhoto {
  id: string | number
  profilePicture: string
}

export interface UserProfile {
  role: Role
  matricule: number
  lastName: string
  firstName: string
  profilePicture: string | null
}

export function getProfilePictureAlias(profile: UserProfile): string {
  return profile.firstName && profile.lastName
    ? `${profile.firstName.charAt(0)}${profile.lastName.charAt(0)}`
    : 'N/A'
}

export interface Task {
  id: string
  site: string
  anomalyRef: string
  correctiveAction: string
  responsible: string
  startDate: string
  dueDate: string
  progress: number | null
  status: ProcessStatus
  previous: Task[] | null
  children: Task[] | null
  childIndex: number | null
}

export function getTaskIcon(status: ProcessStatus): ProjectStatusIcon {
  return getProjectIcon(status)
}

export function isLeafTask(task: Task): boolean {
  return task.children === null
}
