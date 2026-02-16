import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import useStore from '../../app/store'
import GlassCard from '../../shared/ui/GlassCard'
import Button from '../../shared/ui/Button'
import StatusBadge from '../../shared/ui/StatusBadge'
import ProgressBar from '../../shared/ui/ProgressBar'
import Skeleton from '../../shared/ui/Skeleton'
import { formatDate, getDaysRemaining } from '../../shared/lib/format'

export default function DashboardPage() {
    const navigate = useNavigate()
    const { profile, isLoadingProfile, fetchProfile } = useStore()

    useEffect(() => {
        fetchProfile()
    }, [])

    if (isLoadingProfile) {
        return <DashboardSkeleton />
    }

    const subscription = profile?.subscription
    const hasActiveSubscription = subscription?.status === 'active'
    const daysRemaining = subscription ? getDaysRemaining(subscription.end_date) : 0
    const daysTotal = subscription?.plan_days || 30
    const progress = hasActiveSubscription ? (daysRemaining / daysTotal) * 100 : 0

    return (
        <div className="min-h-screen bg-gradient-to-br from-bg-primary via-bg-secondary to-bg-primary p-4 pb-20">
            {/* Animated Background */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-neon-cyan/10 rounded-full blur-3xl animate-float" />
                <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-neon-purple/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-2xl mx-auto">
                {/* Header */}
                <div className="mb-8 animate-slide-up">
                    <h1 className="text-4xl font-black bg-gradient-to-r from-neon-cyan via-neon-blue to-neon-purple text-transparent bg-clip-text mb-2">
                        ⚡ PREMIUM VPN
                    </h1>
                    <p className="text-white/70 text-lg">
                        Добро пожаловать, {profile?.first_name}!
                    </p>
                </div>

                {/* Subscription Card */}
                <GlassCard
                    variant="primary"
                    glow
                    className="mb-6 animate-fade-in"
                >
                    <div className="flex items-start justify-between mb-4">
                        <div>
                            <h2 className="text-2xl font-bold text-white mb-1">
                                {hasActiveSubscription ? 'Premium Plan' : 'Нет подписки'}
                            </h2>
                            <p className="text-white/60 text-sm">
                                {hasActiveSubscription
                                    ? `Истекает ${formatDate(subscription.end_date)}`
                                    : 'Выберите тариф для начала'
                                }
                            </p>
                        </div>
                        <StatusBadge
                            status={hasActiveSubscription ? 'active' : 'expired'}
                            pulse={hasActiveSubscription}
                        />
                    </div>

                    {hasActiveSubscription && (
                        <>
                            <ProgressBar
                                value={daysRemaining}
                                max={daysTotal}
                                variant="neon"
                                animated
                                className="mb-4"
                            />

                            <div className="grid grid-cols-2 gap-4 mb-4">
                                <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                                    <p className="text-white/60 text-sm mb-1">Осталось дней</p>
                                    <p className="text-3xl font-black bg-gradient-to-r from-neon-cyan to-neon-blue text-transparent bg-clip-text">
                                        {daysRemaining}
                                    </p>
                                </div>
                                <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                                    <p className="text-white/60 text-sm mb-1">Тариф</p>
                                    <p className="text-3xl font-black bg-gradient-to-r from-neon-purple to-neon-pink text-transparent bg-clip-text">
                                        {daysTotal}д
                                    </p>
                                </div>
                            </div>
                        </>
                    )}

                    <div className="grid grid-cols-2 gap-3">
                        <Button
                            variant="neon"
                            glow
                            onClick={() => navigate('/config')}
                            disabled={!hasActiveSubscription}
                        >
                            🔐 Конфигурация
                        </Button>
                        <Button
                            variant="outline"
                            onClick={() => navigate('/plans')}
                        >
                            💎 {hasActiveSubscription ? 'Продлить' : 'Купить'}
                        </Button>
                    </div>
                </GlassCard>

                {/* Features */}
                <GlassCard variant="secondary" className="mb-6 animate-fade-in" style={{ animationDelay: '100ms' }}>
                    <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                        <span className="text-2xl">✨</span>
                        Возможности
                    </h3>
                    <div className="space-y-3">
                        {[
                            { icon: '🌐', title: 'Безлимитный трафик', desc: 'Никаких ограничений' },
                            { icon: '⚡', title: 'Высокая скорость', desc: 'До 1 Гбит/с' },
                            { icon: '📱', title: '3 устройства', desc: 'Одновременно' },
                            { icon: '💎', title: '24/7 Поддержка', desc: 'Всегда на связи' },
                        ].map((feature, i) => (
                            <div
                                key={i}
                                className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 hover:border-neon-cyan/30 transition-all duration-200"
                            >
                                <div className="text-3xl">{feature.icon}</div>
                                <div className="flex-1">
                                    <p className="font-semibold text-white">{feature.title}</p>
                                    <p className="text-sm text-white/60">{feature.desc}</p>
                                </div>
                                <div className="text-neon-green text-xl">✓</div>
                            </div>
                        ))}
                    </div>
                </GlassCard>

                {/* Referral */}
                <GlassCard
                    variant="accent"
                    className="animate-fade-in cursor-pointer hover:scale-[1.02]"
                    style={{ animationDelay: '200ms' }}
                    onClick={() => navigate('/referral')}
                >
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="text-4xl">🎁</div>
                            <div>
                                <p className="font-bold text-white text-lg">Реферальная программа</p>
                                <p className="text-white/60 text-sm">
                                    {profile?.referral_stats?.total_referrals || 0} приглашено
                                </p>
                            </div>
                        </div>
                        <div className="text-white/40 text-2xl">→</div>
                    </div>
                </GlassCard>
            </div>
        </div>
    )
}

function DashboardSkeleton() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-bg-primary via-bg-secondary to-bg-primary p-4 pb-20">
            <div className="relative z-10 max-w-2xl mx-auto">
                <div className="mb-8">
                    <Skeleton lines={2} className="w-64" />
                </div>
                <Skeleton variant="card" className="mb-6" />
                <Skeleton variant="card" className="mb-6" />
                <Skeleton variant="card" />
            </div>
        </div>
    )
}
