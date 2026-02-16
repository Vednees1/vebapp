import { useState } from 'react'
import { createPayment } from '../services/api'
import { hapticFeedback, showAlert } from '../utils/telegram'

const plans = [
    {
        days: 7,
        price: 100,
        popular: false,
        emoji: '📅',
        badge: null,
        gradient: 'from-blue-500/20 to-cyan-500/20',
        hoverGradient: 'group-hover:from-blue-400/10 group-hover:to-cyan-400/10'
    },
    {
        days: 30,
        price: 350,
        popular: true,
        emoji: '🔥',
        badge: 'Популярный',
        gradient: 'from-orange-500/20 to-red-500/20',
        hoverGradient: 'group-hover:from-orange-400/10 group-hover:to-red-400/10'
    },
    {
        days: 90,
        price: 900,
        popular: false,
        emoji: '💎',
        badge: 'Выгодно -20%',
        gradient: 'from-purple-500/20 to-pink-500/20',
        hoverGradient: 'group-hover:from-purple-400/10 group-hover:to-pink-400/10'
    },
    {
        days: 180,
        price: 1600,
        popular: false,
        emoji: '👑',
        badge: 'VIP -35%',
        gradient: 'from-yellow-500/20 to-amber-500/20',
        hoverGradient: 'group-hover:from-yellow-400/10 group-hover:to-amber-400/10'
    },
]

export default function Plans() {
    const [loading, setLoading] = useState(false)
    const [selectedPlan, setSelectedPlan] = useState(null)

    const handleSelectPlan = async (plan) => {
        hapticFeedback('medium')
        setSelectedPlan(plan)
        setLoading(true)

        try {
            const payment = await createPayment(plan.days, 'telegram_stars')

            showAlert(`Платеж создан! Сумма: ${payment.amount} ${payment.currency}`)

        } catch (error) {
            console.error('Payment error:', error)
            showAlert('Не удалось создать платеж. Попробуйте снова.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 p-4 pb-20">
            {/* Animated Background */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-slow"></div>
                <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
            </div>

            {/* Content */}
            <div className="relative z-10">
                <div className="mb-6 text-center animate-slide-up">
                    <div className="inline-block bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 text-transparent bg-clip-text mb-2">
                        <h1 className="text-4xl font-black tracking-tight">
                            💎 ТАРИФЫ 💎
                        </h1>
                    </div>
                    <p className="text-white/90 text-lg font-medium">
                        Выберите план, который вам подходит
                    </p>
                </div>

                <div className="space-y-4 mb-6">
                    {plans.map((plan, index) => (
                        <div
                            key={plan.days}
                            className={`group relative overflow-hidden bg-gradient-to-br ${plan.gradient} backdrop-blur-xl rounded-3xl p-6 border ${plan.popular ? 'border-yellow-400/50 shadow-2xl shadow-yellow-500/20' : 'border-white/20'
                                } hover:border-white/40 transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer animate-fade-in`}
                            style={{ animationDelay: `${index * 100}ms` }}
                            onClick={() => !loading && handleSelectPlan(plan)}
                        >
                            <div className={`absolute inset-0 bg-gradient-to-br ${plan.hoverGradient} transition-all duration-300`}></div>

                            {plan.badge && (
                                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-10">
                                    <div className="bg-gradient-to-r from-yellow-400 to-orange-500 px-4 py-1 rounded-full shadow-lg">
                                        <span className="text-white font-bold text-sm flex items-center gap-1">
                                            <span className="animate-pulse">⭐</span> {plan.badge}
                                        </span>
                                    </div>
                                </div>
                            )}

                            <div className="relative">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="text-5xl group-hover:scale-110 transition-transform duration-300">
                                            {plan.emoji}
                                        </div>
                                        <div>
                                            <h3 className="text-3xl font-black text-white">
                                                {plan.days} дней
                                            </h3>
                                            <p className="text-white/70 text-sm">
                                                {(plan.price / plan.days).toFixed(1)} ⭐ в день
                                            </p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-4xl font-black bg-gradient-to-r from-yellow-400 to-yellow-600 text-transparent bg-clip-text">
                                            {plan.price} ⭐
                                        </div>
                                        <p className="text-white/60 text-sm">
                                            Telegram Stars
                                        </p>
                                    </div>
                                </div>

                                <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
                                    <div className="grid grid-cols-2 gap-2">
                                        {[
                                            { icon: '🌐', text: 'Безлимит' },
                                            { icon: '⚡', text: '1 Гбит/с' },
                                            { icon: '📱', text: '3 устройства' },
                                            { icon: '💎', text: '24/7' }
                                        ].map((feature, i) => (
                                            <div key={i} className="flex items-center gap-2 text-white/90 text-sm">
                                                <span>{feature.icon}</span>
                                                <span>{feature.text}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {loading && selectedPlan?.days === plan.days && (
                                    <div className="absolute inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center rounded-3xl">
                                        <div className="relative">
                                            <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-yellow-400"></div>
                                            <div className="absolute top-0 left-0 right-0 bottom-0 flex items-center justify-center">
                                                <div className="animate-pulse text-2xl">⚡</div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Info Card */}
                <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-6 border border-white/20 shadow-2xl animate-fade-in">
                    <h3 className="font-bold text-xl text-white mb-4 flex items-center gap-2">
                        <span className="text-2xl">💡</span>
                        Способы оплаты
                    </h3>
                    <div className="space-y-3">
                        <div className="flex items-center gap-3 bg-white/5 rounded-xl p-3 border border-white/10">
                            <div className="text-3xl">⭐</div>
                            <div>
                                <p className="text-white font-semibold">Telegram Stars</p>
                                <p className="text-white/60 text-sm">Быстро и удобно</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 bg-white/5 rounded-xl p-3 border border-white/10">
                            <div className="text-3xl">💎</div>
                            <div>
                                <p className="text-white font-semibold">Криптовалюта</p>
                                <p className="text-white/60 text-sm">Через CryptoBot</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
