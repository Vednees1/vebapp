import { useEffect, useState } from 'react'
import { getUserProfile } from '../services/api'
import { hapticFeedback } from '../utils/telegram'

export default function Referral() {
    const [profile, setProfile] = useState(null)
    const [loading, setLoading] = useState(true)
    const [copied, setCopied] = useState(false)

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

    const copyReferralLink = () => {
        const link = profile?.referral_stats?.referral_link
        if (link) {
            navigator.clipboard.writeText(link)
            hapticFeedback('success')
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
            window.Telegram.WebApp.showAlert('Реферальная ссылка скопирована!')
        }
    }

    const shareReferralLink = () => {
        const link = profile?.referral_stats?.referral_link
        if (link) {
            hapticFeedback('medium')
            const text = `🚀 Присоединяйся ко мне в этом потрясающем VPN сервисе! Получи безопасный и быстрый доступ в интернет.\n\n${link}`
            window.Telegram.WebApp.openTelegramLink(`https://t.me/share/url?url=${encodeURIComponent(link)}&text=${encodeURIComponent(text)}`)
        }
    }

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900">
                <div className="text-center">
                    <div className="relative">
                        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-yellow-400 mx-auto"></div>
                        <div className="absolute top-0 left-0 right-0 bottom-0 flex items-center justify-center">
                            <div className="animate-pulse text-3xl">🎁</div>
                        </div>
                    </div>
                    <p className="text-white mt-4 font-semibold animate-pulse">Загрузка...</p>
                </div>
            </div>
        )
    }

    const referralStats = profile?.referral_stats || {}
    const totalReferrals = referralStats.total_referrals || 0
    const bonusDays = totalReferrals * 3

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 p-4 pb-20">
            {/* Animated Background */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-yellow-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-slow"></div>
                <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-orange-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
            </div>

            {/* Content */}
            <div className="relative z-10">
                <div className="mb-6 text-center animate-slide-up">
                    <div className="inline-block bg-gradient-to-r from-yellow-400 via-orange-500 to-red-600 text-transparent bg-clip-text mb-2">
                        <h1 className="text-4xl font-black tracking-tight">
                            🎁 РЕФЕРАЛЫ 🎁
                        </h1>
                    </div>
                    <p className="text-white/90 text-lg font-medium">
                        Приглашай друзей и зарабатывай бонусы
                    </p>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 backdrop-blur-xl rounded-3xl p-6 border border-white/20 shadow-2xl text-center animate-fade-in">
                        <div className="text-6xl font-black bg-gradient-to-r from-blue-400 to-cyan-400 text-transparent bg-clip-text mb-2">
                            {totalReferrals}
                        </div>
                        <p className="text-white/80 font-semibold">Приглашено</p>
                        <p className="text-white/60 text-sm">друзей</p>
                    </div>

                    <div className="bg-gradient-to-br from-yellow-500/20 to-orange-500/20 backdrop-blur-xl rounded-3xl p-6 border border-white/20 shadow-2xl text-center animate-fade-in" style={{ animationDelay: '100ms' }}>
                        <div className="text-6xl font-black bg-gradient-to-r from-yellow-400 to-orange-400 text-transparent bg-clip-text mb-2">
                            {bonusDays}
                        </div>
                        <p className="text-white/80 font-semibold">Заработано</p>
                        <p className="text-white/60 text-sm">бонусных дней</p>
                    </div>
                </div>

                {/* Referral Link Card */}
                <div className="mb-6 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-6 border border-white/20 shadow-2xl animate-fade-in" style={{ animationDelay: '200ms' }}>
                    <h3 className="font-bold text-2xl text-white mb-4 flex items-center gap-2">
                        <span className="text-3xl">🔗</span>
                        Твоя реферальная ссылка
                    </h3>
                    <div className="bg-gradient-to-r from-gray-900/50 to-gray-800/50 p-4 rounded-2xl mb-4 border border-white/10">
                        <code className="text-xs text-yellow-400 break-all font-mono">
                            {referralStats.referral_link}
                        </code>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                        <button
                            onClick={copyReferralLink}
                            className={`py-4 rounded-2xl font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-2xl active:scale-95 ${copied
                                    ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white'
                                    : 'bg-gradient-to-r from-gray-600 to-gray-700 text-white hover:from-gray-700 hover:to-gray-800'
                                }`}
                        >
                            {copied ? '✓' : '📋'} {copied ? 'Готово' : 'Копировать'}
                        </button>
                        <button
                            onClick={shareReferralLink}
                            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 rounded-2xl font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-2xl hover:from-blue-600 hover:to-purple-700 active:scale-95"
                        >
                            📤 Поделиться
                        </button>
                    </div>
                </div>

                {/* How it Works Card */}
                <div className="mb-6 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-6 border border-white/20 shadow-2xl animate-fade-in" style={{ animationDelay: '300ms' }}>
                    <h3 className="font-bold text-2xl text-white mb-6 flex items-center gap-2">
                        <span className="text-3xl">💡</span>
                        Как это работает
                    </h3>
                    <div className="space-y-4">
                        {[
                            {
                                step: '1',
                                title: 'Поделись ссылкой',
                                desc: 'Отправь свою уникальную реферальную ссылку друзьям',
                                icon: '📤',
                                gradient: 'from-blue-500 to-cyan-500'
                            },
                            {
                                step: '2',
                                title: 'Они регистрируются',
                                desc: 'Твой друг присоединяется по твоей ссылке',
                                icon: '✨',
                                gradient: 'from-purple-500 to-pink-500'
                            },
                            {
                                step: '3',
                                title: 'Получай награды',
                                desc: 'Получи 3 бонусных дня + 10% комиссии',
                                icon: '🎁',
                                gradient: 'from-yellow-500 to-orange-500'
                            }
                        ].map((item, index) => (
                            <div
                                key={index}
                                className="flex items-start gap-4 bg-white/5 rounded-2xl p-4 border border-white/10 hover:bg-white/10 transition-all duration-300 hover:scale-105"
                            >
                                <div className={`bg-gradient-to-r ${item.gradient} text-white rounded-2xl w-14 h-14 flex items-center justify-center font-black text-2xl flex-shrink-0 shadow-lg`}>
                                    {item.icon}
                                </div>
                                <div className="flex-1">
                                    <h4 className="font-bold text-white text-lg mb-1">
                                        {item.title}
                                    </h4>
                                    <p className="text-white/70 text-sm">
                                        {item.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Benefits Card */}
                <div className="bg-gradient-to-br from-yellow-500/20 to-orange-500/20 backdrop-blur-xl rounded-3xl p-6 border border-yellow-400/30 shadow-2xl animate-fade-in" style={{ animationDelay: '400ms' }}>
                    <h3 className="font-bold text-2xl text-yellow-400 mb-4 flex items-center gap-2">
                        <span className="text-3xl">💰</span>
                        Преимущества программы
                    </h3>
                    <div className="space-y-3">
                        {[
                            { icon: '🎁', text: '3 бонусных дня за каждого друга' },
                            { icon: '💎', text: '10% комиссия с их платежей' },
                            { icon: '🔥', text: 'Безлимитное количество приглашений' },
                            { icon: '⭐', text: 'Пожизненные награды' }
                        ].map((benefit, index) => (
                            <div
                                key={index}
                                className="flex items-center gap-3 bg-white/10 rounded-xl p-3 border border-yellow-400/20"
                            >
                                <div className="text-3xl">{benefit.icon}</div>
                                <p className="text-white font-semibold flex-1">{benefit.text}</p>
                                <div className="text-green-400 text-2xl">✓</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
