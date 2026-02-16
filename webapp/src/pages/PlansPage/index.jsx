import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import GlassCard from '../../shared/ui/GlassCard'
import Button from '../../shared/ui/Button'
import { PLAN_OPTIONS } from '../../shared/config/theme'
import { formatPrice, formatDuration } from '../../shared/lib/format'
import { hapticFeedback, showAlert } from '../../shared/lib/telegram'
import { createPayment } from '../../shared/api/client'

export default function PlansPage() {
    const navigate = useNavigate()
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
        <div className="min-h-screen bg-gradient-to-br from-bg-primary via-bg-secondary to-bg-primary p-4 pb-20">
            {/* Animated Background */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-neon-purple/10 rounded-full blur-3xl animate-float" />
                <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-neon-pink/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-2xl mx-auto">
                {/* Header */}
                <div className="mb-8 text-center animate-slide-up">
                    <h1 className="text-4xl font-black bg-gradient-to-r from-neon-purple via-neon-pink to-neon-cyan text-transparent bg-clip-text mb-2">
                        💎 ТАРИФЫ
                    </h1>
                    <p className="text-white/70 text-lg">
                        Выберите план, который вам подходит
                    </p>
                </div>

                {/* Plans Grid */}
                <div className="space-y-4 mb-6">
                    {PLAN_OPTIONS.map((plan, index) => {
                        const pricePerDay = (plan.price / plan.days).toFixed(1)
                        const isSelected = selectedPlan?.days === plan.days
                        const isLoading = loading && isSelected

                        return (
                            <GlassCard
                                key={plan.days}
                                variant={plan.badge ? 'accent' : 'primary'}
                                glow={plan.badge === 'Популярный'}
                                className={`relative overflow-hidden cursor-pointer transition-all duration-300 animate-fade-in ${isSelected ? 'ring-2 ring-neon-cyan' : ''
                                    }`}
                                style={{ animationDelay: `${index * 100}ms` }}
                                onClick={() => !loading && handleSelectPlan(plan)}
                            >
                                {/* Badge */}
                                {plan.badge && (
                                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-10">
                                        <div className="bg-gradient-to-r from-neon-cyan to-neon-blue px-4 py-1 rounded-full shadow-neon-cyan">
                                            <span className="text-white font-bold text-sm flex items-center gap-1">
                                                <span className="animate-pulse">⭐</span> {plan.badge}
                                            </span>
                                        </div>
                                    </div>
                                )}

                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="text-5xl">{plan.emoji}</div>
                                        <div>
                                            <h3 className="text-2xl font-black text-white">
                                                {formatDuration(plan.days)}
                                            </h3>
                                            <p className="text-white/60 text-sm">
                                                {pricePerDay} ⭐ в день
                                            </p>
                                        </div>
                                    </div>

                                    <div className="text-right">
                                        <div className="text-3xl font-black bg-gradient-to-r from-neon-cyan to-neon-blue text-transparent bg-clip-text">
                                            {formatPrice(plan.price)}
                                        </div>
                                        {plan.discount && (
                                            <div className="text-neon-green text-sm font-semibold">
                                                -{plan.discount}%
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Features */}
                                <div className="grid grid-cols-2 gap-2 mt-4 p-4 bg-white/5 rounded-xl border border-white/10">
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

                                {/* Loading Overlay */}
                                {isLoading && (
                                    <div className="absolute inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center rounded-2xl">
                                        <div className="relative">
                                            <div className="w-12 h-12 border-4 border-neon-cyan/20 border-t-neon-cyan rounded-full animate-spin" />
                                            <div className="absolute top-0 left-0 right-0 bottom-0 flex items-center justify-center">
                                                <div className="text-2xl animate-pulse">⚡</div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </GlassCard>
                        )
                    })}
                </div>

                {/* Payment Methods */}
                <GlassCard variant="secondary" className="animate-fade-in" style={{ animationDelay: '400ms' }}>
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
                </GlassCard>
            </div>
        </div>
    )
}
