import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getUserProfile } from '../services/api'
import { hapticFeedback } from '../utils/telegram'

export default function Dashboard({ user }) {
    const navigate = useNavigate()
    const [profile, setProfile] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        loadProfile()
    }, [])

    const loadProfile = async () => {
        try {
            const data = await getUserProfile()
            setProfile(data)
        } catch (error) {
            console.error('Failed to load profile:', error)
        } finally {
            setLoading(false)
        }
    }

    const handleNavigation = (path) => {
        hapticFeedback('light')
        navigate(path)
    }

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900">
                <div className="text-center">
                    <div className="relative">
                        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-400 mx-auto"></div>
                        <div className="absolute top-0 left-0 right-0 bottom-0 flex items-center justify-center">
                            <div className="animate-pulse text-3xl">🚀</div>
                        </div>
                    </div>
                    <p className="text-white mt-4 font-semibold animate-pulse">Загрузка...</p>
                </div>
            </div>
        )
    }

    const subscription = profile?.subscription
    const hasActiveSubscription = subscription?.is_active

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 p-4 pb-20">
            {/* Animated Background */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-slow"></div>
                <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-slow" style={{ animationDelay: '4s' }}></div>
            </div>

            {/* Content */}
            <div className="relative z-10">
                {/* Premium Header */}
                <div className="mb-6 text-center animate-slide-up">
                    <div className="inline-block bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 text-transparent bg-clip-text mb-2">
                        <h1 className="text-4xl font-black tracking-tight">
                            ⚡ PREMIUM VPN ⚡
                        </h1>
                    </div>
                    <p className="text-white/90 text-lg font-medium">
                        Привет, <span className="text-yellow-400 font-bold">{user?.first_name}</span>! 👋
                    </p>
                    <p className="text-white/60 text-sm mt-1">
                        ID: {user?.telegram_id}
                    </p>
                </div>

                {/* Premium Subscription Card */}
                <div className="mb-6 animate-fade-in">
                    <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-6 border border-white/20 shadow-2xl">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                                <span className="text-3xl">💎</span>
                                Подписка
                            </h2>
                            {hasActiveSubscription ? (
                                <div className="px-4 py-2 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full shadow-lg">
                                    <span className="text-white font-bold text-sm flex items-center gap-1">
                                        <span className="animate-pulse">●</span> Активна
                                    </span>
                                </div>
                            ) : (
                                <div className="px-4 py-2 bg-gradient-to-r from-red-400 to-rose-500 rounded-full shadow-lg">
                                    <span className="text-white font-bold text-sm">Неактивна</span>
                                </div>
                            )}
                        </div>

                        {hasActiveSubscription ? (
                            <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
                                        <p className="text-white/60 text-sm mb-1">План</p>
                                        <p className="text-white font-bold text-xl">{subscription.plan_days} дней</p>
                                    </div>
                                    <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
                                        <p className="text-white/60 text-sm mb-1">Осталось</p>
                                        <p className="text-yellow-400 font-bold text-xl">{subscription.days_remaining} дней</p>
                                    </div>
                                </div>
                                <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
                                    <p className="text-white/60 text-sm mb-2">Истекает</p>
                                    <p className="text-white font-semibold">{new Date(subscription.end_date).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                                </div>
                            </div>
                        ) : (
                            <div className="text-center py-8">
                                <div className="text-6xl mb-4 animate-bounce">🔒</div>
                                <p className="text-white/80 text-lg mb-2">Нет активной подписки</p>
                                <p className="text-white/60">Выберите тариф и начните пользоваться!</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Premium Action Cards */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                    <button
                        onClick={() => handleNavigation('/plans')}
                        className="group relative overflow-hidden bg-gradient-to-br from-blue-500/20 to-purple-500/20 backdrop-blur-xl rounded-2xl p-6 border border-white/20 hover:border-white/40 transition-all duration-300 hover:scale-105 hover:shadow-2xl active:scale-95"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-400/0 to-purple-400/0 group-hover:from-blue-400/10 group-hover:to-purple-400/10 transition-all duration-300"></div>
                        <div className="relative text-center">
                            <div className="text-5xl mb-3 group-hover:scale-110 transition-transform duration-300">
                                {hasActiveSubscription ? '⚡' : '💳'}
                            </div>
                            <h3 className="font-bold text-white text-lg">
                                {hasActiveSubscription ? 'Продлить' : 'Купить'}
                            </h3>
                        </div>
                    </button>

                    <button
                        onClick={() => handleNavigation('/config')}
                        className={`group relative overflow-hidden backdrop-blur-xl rounded-2xl p-6 border transition-all duration-300 active:scale-95 ${hasActiveSubscription
                                ? 'bg-gradient-to-br from-green-500/20 to-emerald-500/20 border-white/20 hover:border-white/40 hover:scale-105 hover:shadow-2xl'
                                : 'bg-white/5 border-white/10 opacity-50 cursor-not-allowed'
                            }`}
                        disabled={!hasActiveSubscription}
                    >
                        <div className={`absolute inset-0 transition-all duration-300 ${hasActiveSubscription ? 'bg-gradient-to-br from-green-400/0 to-emerald-400/0 group-hover:from-green-400/10 group-hover:to-emerald-400/10' : ''}`}></div>
                        <div className="relative text-center">
                            <div className={`text-5xl mb-3 transition-transform duration-300 ${hasActiveSubscription ? 'group-hover:scale-110' : ''}`}>
                                🔐
                            </div>
                            <h3 className="font-bold text-white text-lg">
                                Конфиг
                            </h3>
                        </div>
                    </button>

                    <button
                        onClick={() => handleNavigation('/referral')}
                        className="group relative overflow-hidden bg-gradient-to-br from-yellow-500/20 to-orange-500/20 backdrop-blur-xl rounded-2xl p-6 border border-white/20 hover:border-white/40 transition-all duration-300 hover:scale-105 hover:shadow-2xl active:scale-95"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/0 to-orange-400/0 group-hover:from-yellow-400/10 group-hover:to-orange-400/10 transition-all duration-300"></div>
                        <div className="relative text-center">
                            <div className="text-5xl mb-3 group-hover:scale-110 transition-transform duration-300">🎁</div>
                            <h3 className="font-bold text-white text-lg">
                                Рефералы
                            </h3>
                        </div>
                    </button>

                    <button
                        onClick={() => window.Telegram.WebApp.openTelegramLink('https://t.me/support')}
                        className="group relative overflow-hidden bg-gradient-to-br from-pink-500/20 to-rose-500/20 backdrop-blur-xl rounded-2xl p-6 border border-white/20 hover:border-white/40 transition-all duration-300 hover:scale-105 hover:shadow-2xl active:scale-95"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-pink-400/0 to-rose-400/0 group-hover:from-pink-400/10 group-hover:to-rose-400/10 transition-all duration-300"></div>
                        <div className="relative text-center">
                            <div className="text-5xl mb-3 group-hover:scale-110 transition-transform duration-300">💬</div>
                            <h3 className="font-bold text-white text-lg">
                                Поддержка
                            </h3>
                        </div>
                    </button>
                </div>

                {/* Premium Features Card */}
                <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-6 border border-white/20 shadow-2xl animate-fade-in">
                    <h3 className="font-bold text-2xl text-white mb-4 flex items-center gap-2">
                        <span className="text-3xl">✨</span>
                        Премиум возможности
                    </h3>
                    <div className="space-y-3">
                        {[
                            { icon: '🌐', title: 'Безлимитный трафик', desc: 'Никаких ограничений!' },
                            { icon: '⚡', title: 'Высокая скорость', desc: 'До 1 Гбит/с' },
                            { icon: '🔐', title: 'Полная анонимность', desc: 'Без логов и слежки' },
                            { icon: '📱', title: 'До 3 устройств', desc: 'Одновременно' },
                            { icon: '💎', title: 'Поддержка 24/7', desc: 'Всегда на связи' }
                        ].map((feature, index) => (
                            <div
                                key={index}
                                className="flex items-center gap-4 bg-white/5 rounded-xl p-3 border border-white/10 hover:bg-white/10 transition-all duration-300 hover:scale-105"
                                style={{ animationDelay: `${index * 100}ms` }}
                            >
                                <div className="text-3xl">{feature.icon}</div>
                                <div className="flex-1">
                                    <p className="text-white font-semibold">{feature.title}</p>
                                    <p className="text-white/60 text-sm">{feature.desc}</p>
                                </div>
                                <div className="text-green-400 text-xl">✓</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
