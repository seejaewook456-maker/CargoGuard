import axios from 'axios'

/**
 * Shared Axios instance for the CargoGuard backend.
 * Feature modules (e.g. src/api/inspection.ts) should import this client
 * instead of creating their own instances.
 */
const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 10_000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  responseType: 'json',
})

export default apiClient
