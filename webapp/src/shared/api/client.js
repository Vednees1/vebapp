import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1'

// Create axios instance
const apiClient = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
})

// Request interceptor - add auth token
apiClient.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token')
        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }
        return config
    },
    (error) => Promise.reject(error)
)

// Response interceptor - handle errors
apiClient.interceptors.response.use(
    (response) => response.data,
    (error) => {
        if (error.response?.status === 401) {
            // Token expired or invalid
            localStorage.removeItem('token')
            window.location.reload()
        }

        const message = error.response?.data?.detail || error.message || 'An error occurred'
        return Promise.reject(new Error(message))
    }
)

// API methods
export const authenticateUser = (initData) => {
    return apiClient.post('/auth/telegram', { init_data: initData })
}

export const getUserProfile = () => {
    return apiClient.get('/users/profile')
}

export const getUserStats = () => {
    return apiClient.get('/users/stats')
}

export const getVPNConfig = () => {
    return apiClient.get('/vpn/config')
}

export const getVPNQRCode = () => {
    return apiClient.get('/vpn/qr-code')
}

export const createPayment = (planDays, method) => {
    return apiClient.post('/payments/create', {
        plan_days: planDays,
        payment_method: method
    })
}

export default apiClient
