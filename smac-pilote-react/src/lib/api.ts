import axios from 'axios'
import { installMocks } from '@/mocks'

const BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8080'

const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
})

if (import.meta.env.VITE_USE_MOCK === 'true') {
  installMocks(api)
}

api.interceptors.request.use((config) => {
  const isAuthRoute =
    config.url?.includes('/api/v1/auth/') ||
    config.url?.includes('/api/v1/meta-data/') ||
    config.url?.includes('/api/v1/demo/')

  if (!isAuthRoute) {
    const token = sessionStorage.getItem('authToken')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      sessionStorage.clear()
      window.location.href = '/authentication/signin'
    }
    return Promise.reject(error)
  }
)

export default api
