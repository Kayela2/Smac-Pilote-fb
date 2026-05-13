import api from '@/lib/api'
import { AuthRequest } from '@/types/requests'
import { ApiResponse, AuthResponse } from '@/types/responses'

export const authService = {
  authenticate(request: AuthRequest) {
    return api.post<ApiResponse<AuthResponse>>('/api/v1/auth/authenticate', request)
  },

  logout() {
    return api.get<ApiResponse>('/api/v1/auth/logout')
  },

  checkTokenValidity(token: string) {
    return api.get<ApiResponse>(`/api/v1/auth/check-token-validity/${token}`)
  },
}
