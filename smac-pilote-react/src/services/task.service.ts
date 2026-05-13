import api from '@/lib/api'
import { ApiResponse } from '@/types/responses'
import { Task } from '@/types/models'
import { QueryParam } from '@/types/types'

export const taskService = {
  getTasks(params?: QueryParam) {
    return api.get<ApiResponse<{ content: Task[]; totalPages: number; totalElements: number }>>('/api/v1/task/get/all', { params })
  },

  getTask(taskId: string) {
    return api.get<ApiResponse<Task>>(`/api/v1/task/get/id/${taskId}`)
  },
}
