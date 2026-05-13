export type ProjectStatusIcon =
  | 'initialise'
  | 'pas-commence'
  | 'en-cours'
  | 'planifie'
  | 'termine'
  | 'en-attente'

export type ProjectDetailsRoutePaths =
  | 'informations'
  | 'site-monitoring'
  | 'financial-monitoring'
  | 'guarantee'

export type ProjectStakeholderPole =
  | 'BUREAU DE CONTRÔLE'
  | 'OPX'
  | 'COORDINATEUR'
  | 'DESTINATAIRE'
  | 'MOE EXE'
  | 'ENTREPRISE GENERALE'
  | 'BE ETUDES'
  | 'ECONOMISTE'

export type MessageType = 'SUCCESS' | 'ERROR' | 'WARNING' | 'INFO'

export type MarketType = 'Privé' | 'Public'

export type ProjectType = 'Neuf' | 'Refection'

export type ProjectTechnicity = 'Basse' | 'Moyenne' | 'Haute'

export type QueryParam = Partial<{
  page: number
  size: number
  sort: string
  direction: string
}>
