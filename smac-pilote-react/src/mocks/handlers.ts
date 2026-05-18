import { InternalAxiosRequestConfig, AxiosResponse } from 'axios'
import { MOCK_PROJECTS } from './data/projects'
import { MOCK_TASKS } from './data/tasks'
import { MOCK_USERS, MOCK_STAKEHOLDERS } from './data/users'

function ok<T>(data: T, cfg: InternalAxiosRequestConfig, message = 'OK'): AxiosResponse {
  return { data: { data, message, type: 'SUCCESS' }, status: 200, statusText: 'OK', headers: {}, config: cfg } as AxiosResponse
 }

function fail(message: string, cfg: InternalAxiosRequestConfig): AxiosResponse {
  return { data: { data: null, message, type: 'ERROR' }, status: 200, statusText: 'OK', headers: {}, config: cfg } as AxiosResponse
}

function paginate<T>(items: T[], page = 0, size = 10) {
  const start = page * size
  return { content: items.slice(start, start + size), totalPages: Math.ceil(items.length / size), totalElements: items.length }
}

export function handleMockRequest(url: string, method: string, config: InternalAxiosRequestConfig): AxiosResponse | null {
  const path = url.replace(/^https?:\/\/[^/]+/, '')

  // ── Auth ──────────────────────────────────────────────────────────────────
  if (path === '/api/v1/auth/authenticate' && method === 'post') {
    const body = typeof config.data === 'string' ? JSON.parse(config.data) : (config.data ?? {})
    const user = MOCK_USERS.find(
      u => u.matricule === Number(body.login) && u.password === body.password
    )
    if (!user) return fail('Identifiants invalides', config)
    return ok({ token: user.token, refreshToken: `${user.token}-refresh`, user: user.profile }, config)
  }

  if (path === '/api/v1/auth/logout') return ok(null, config, 'Déconnecté')

  if (path.startsWith('/api/v1/auth/check-token-validity/')) return ok(null, config, 'Token valide')

  // ── Projects ──────────────────────────────────────────────────────────────
  if (path === '/api/v1/project/get/all') {
    const params = config.params ?? {}
    return ok(paginate(MOCK_PROJECTS, Number(params.page ?? 0), Number(params.size ?? 10)), config)
  }

  const projectByIdMatch = path.match(/^\/api\/v1\/project\/get\/id\/(.+)$/)
  if (projectByIdMatch) {
    const project = MOCK_PROJECTS.find(p => p.id === projectByIdMatch[1])
    return project ? ok(project, config) : fail('Projet non trouvé', config)
  }

  const stakeholdersMatch = path.match(/^\/api\/v1\/project\/get\/(.+)\/stake-holders-2$/)
  if (stakeholdersMatch) return ok(MOCK_STAKEHOLDERS, config)

  // ── Tasks ─────────────────────────────────────────────────────────────────
  if (path === '/api/v1/task/get/all') {
    const params = config.params ?? {}
    return ok(paginate(MOCK_TASKS, Number(params.page ?? 0), Number(params.size ?? 10)), config)
  }

  const taskByIdMatch = path.match(/^\/api\/v1\/task\/get\/id\/(.+)$/)
  if (taskByIdMatch) {
    const task = MOCK_TASKS.find(t => t.id === taskByIdMatch[1])
    return task ? ok(task, config) : fail('Tâche non trouvée', config)
  }

  // ── Users ─────────────────────────────────────────────────────────────────
  if (path === '/api/v1/auth/get/all') return ok(MOCK_USERS.map(u => u.profile), config)

  return null
}
