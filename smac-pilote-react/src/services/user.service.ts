import api from '@/lib/api'
import { ApiResponse } from '@/types/responses'
import { UserPhoto } from '@/types/models'

export const userService = {
  getUsers() {
    return api.get<ApiResponse>('/api/v1/auth/get/all')
  },

  getUserPhoto(userId: string | number) {
    console.log(userId);
    return api.get<ApiResponse<UserPhoto>>(`/jsons/user.profile.pictures.json`)
  },
}
