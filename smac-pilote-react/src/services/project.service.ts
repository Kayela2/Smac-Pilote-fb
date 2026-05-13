import api from '@/lib/api'
import { ApiResponse } from '@/types/responses'
import { Project, ProjectStakeholders } from '@/types/models'
import { QueryParam } from '@/types/types'

export const projectService = {
  getProjects(params?: QueryParam) {
    return api.get<ApiResponse<{ content: Project[]; totalPages: number; totalElements: number }>>('/api/v1/project/get/all', { params })
  },

  getProject(projectId: string) {
    return api.get<ApiResponse<Project>>(`/api/v1/project/get/id/${projectId}`)
  },

  getProjectStakeholders(projectId: string) {
    return api.get<ApiResponse<ProjectStakeholders[]>>(`/api/v1/project/get/${projectId}/stake-holders-2`)
  },
}
