import { AxiosInstance } from 'axios'
import { handleMockRequest } from './handlers'

export function installMocks(api: AxiosInstance) {
  api.interceptors.request.use((config) => {
    const url = (config.baseURL ?? '') + (config.url ?? '')
    const method = (config.method ?? 'get').toLowerCase()
    const result = handleMockRequest(url, method, config)
    if (result) {
      config.adapter = () => Promise.resolve(result)
    }
    return config
  })
}
