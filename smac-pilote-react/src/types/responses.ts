import { MessageType } from './types'
import { UserProfile } from './models'

export interface ApiResponse<T = unknown> {
  data: T
  message: string
  type: MessageType
}

export interface SuccessResponse<T = unknown> extends ApiResponse<T> {
  type: 'SUCCESS'
}

export interface WarningResponse<T = unknown> extends ApiResponse<T> {
  type: 'WARNING'
}

export interface InfoResponse<T = unknown> extends ApiResponse<T> {
  type: 'INFO'
}

export interface ErrorResponse<T = unknown> extends ApiResponse<T> {
  type: 'ERROR'
}

export interface AuthResponse {
  token: string
  refreshToken: string
  user: UserProfile
}
