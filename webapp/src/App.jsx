import { lazy, Suspense, useEffect, useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import useStore from './app/store'
import { initTelegram, getTelegramUser } from './shared/lib/telegram'
import { authenticateUser } from './shared/api/client'
import Skeleton from './shared/ui/Skeleton'

// Lazy load pages
const DashboardPage = lazy(() => import('./pages/DashboardPage'))
const PlansPage = lazy(() => import('./pages/PlansPage'))
const ConfigPage = lazy(() => import('./pages/ConfigPage'))
const ReferralPage = lazy(() => import('./pages/ReferralPage'))

function App() {
    const { setUser } = useStore()
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const init = async () => {
            try {
                // Initialize Telegram WebApp
                const tg = initTelegram()
                const tgUser = getTelegramUser()

                if (!tgUser) {
                    throw new Error('Telegram user not found')
                }

                // Authenticate with backend
                const initData = window.Telegram.WebApp.initData
                const authData = await authenticateUser(initData)

                // Store token and user
                localStorage.setItem('token', authData.access_token)
                setUser(authData.user)

                setLoading(false)
            } catch (err) {
                console.error('Initialization error:', err)
                setError(err.message)
                setLoading(false)
            }
        }

        init()
    }, [setUser])

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-bg-primary via-bg-secondary to-bg-primary flex items-center justify-center p-4">
                <div className="text-center">
                    <div className="relative mb-6">
                        <div className="w-16 h-16 border-4 border-neon-cyan/20 border-t-neon-cyan rounded-full animate-spin mx-auto" />
                        <div className="absolute top-0 left-0 right-0 bottom-0 flex items-center justify-center">
                            <div className="text-3xl animate-pulse">⚡</div>
                        </div>
                    </div>
                    <p className="text-white/70 font-semibold animate-pulse">Загрузка...</p>
                </div>
            </div>
        )
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-bg-primary via-bg-secondary to-bg-primary flex items-center justify-center p-4">
                <div className="bg-glass-light backdrop-blur-glass rounded-2xl p-8 border border-white/10 max-w-md w-full text-center">
                    <div className="text-6xl mb-4 animate-bounce">⚠️</div>
                    <h2 className="text-2xl font-bold text-white mb-2">Ошибка</h2>
                    <p className="text-white/70">{error}</p>
                </div>
            </div>
        )
    }

    return (
        <Router>
            <Suspense fallback={<PageLoader />}>
                <Routes>
                    <Route path="/" element={<DashboardPage />} />
                    <Route path="/plans" element={<PlansPage />} />
                    <Route path="/config" element={<ConfigPage />} />
                    <Route path="/referral" element={<ReferralPage />} />
                </Routes>
            </Suspense>
        </Router>
    )
}

function PageLoader() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-bg-primary via-bg-secondary to-bg-primary p-4">
            <div className="max-w-2xl mx-auto">
                <Skeleton lines={2} className="mb-8 w-64" />
                <Skeleton variant="card" className="mb-6" />
                <Skeleton variant="card" />
            </div>
        </div>
    )
}

export default App
