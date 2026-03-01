import axios from 'axios'

/**
 * Axios API client — pre-configured for TradeOS backend.
 *
 * Features:
 *  - Base URL from env
 *  - Automatic JWT injection
 *  - Global 401 handling (redirects to /auth/login)
 *  - Standardized error surface
 */
const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api/v1',
  timeout: 15_000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// ── Request interceptor — attach JWT ──────────────────────────
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('tradeos:token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error),
)

// ── Response interceptor — handle auth errors ─────────────────
apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('tradeos:token')
      window.location.href = '/auth/login'
    }
    return Promise.reject(error.response?.data || error)
  },
)

export default apiClient
