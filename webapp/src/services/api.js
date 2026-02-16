import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api'

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
})

// Add auth token to requests
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token')
    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
})

// Auth
export const authenticateUser = async (initData) => {
    const response = await api.post('/auth/telegram', { init_data: initData })
    return response.data
}

// User
export const getUserProfile = async () => {
    const response = await api.get('/users/profile')
    return response.data
}

export const getUserStats = async () => {
    const response = await api.get('/users/stats')
    return response.data
}

// Subscriptions
export const createSubscription = async (planDays) => {
    const response = await api.post('/subscriptions/create', { plan_days: planDays })
    return response.data
}

export const getSubscriptionStatus = async () => {
    const response = await api.get('/subscriptions/status')
    return response.data
}

export const getSubscriptionHistory = async () => {
    const response = await api.get('/subscriptions/history')
    return response.data
}

// VPN
export const getVPNConfig = async () => {
    const response = await api.get('/vpn/config')
    return response.data
}

export const getVPNQRCode = async () => {
    const response = await api.get('/vpn/qr')
    return response.data
}

export const getVPNStatus = async () => {
    const response = await api.get('/vpn/status')
    return response.data
}

// Payments
export const createPayment = async (planDays, provider = 'telegram_stars') => {
    const response = await api.post('/payments/create', {
        plan_days: planDays,
        provider
    })
    return response.data
}

export const getPaymentStatus = async (paymentId) => {
    const response = await api.get(`/payments/status/${paymentId}`)
    return response.data
}

export default api
