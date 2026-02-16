import { useState, useEffect } from 'react'
import useStore from '../../app/store'
import GlassCard from '../../shared/ui/GlassCard'
import Button from '../../shared/ui/Button'
import Skeleton from '../../shared/ui/Skeleton'
import { hapticFeedback, showAlert } from '../../shared/lib/telegram'

export default function ReferralPage() {
    const { profile, fetchProfile } = useStore()
    const [copied, setCopied] = useState(false)

    useEffect(() => {
        fetchProfile()
    }, [])

    const referralStats = profile?.referral_stats || {
        total_referrals: 0,
        bonus_days_earned: 0,
        referral_link: ''
    }

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(referralStats.referral_link)
            setCopied(true)
            hapticFeedback('success')

            setTimeout(() => setCopied(false), 2000)
        } catch (error) {
            showAlert('Не удалось скопировать')
        }
    }

    const handleShare = () => {
        hapticFeedback('medium')

        const text = `🚀 Присоединяйся к лучшему VPN сервису!\n\n✨ Быстрый и безопасный\n💎 Доступные цены\n🎁 Бонусы за регистрацию\n\n${referralStats.referral_link}`

        if (window.Telegram?.WebApp) {
            window.Telegram.WebApp.openTelegramLink(`https://t.me/share/url?url=${encodeURIComponent(referralStats.referral_link)}&text=${encodeURIComponent(text)}`)
        }
    }

    if (!profile) {
        return <ReferralSkeleton />
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-bg-primary via-bg-secondary to-bg-primary p-4 pb-20">
            {/* Animated Background */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-neon-pink/10 rounded-full blur-3xl animate-float" />
                <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-neon-purple/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-2xl mx-auto">
                {/* Header */}
                <div className="mb-8 text-center animate-slide-up">
                    <h1 className="text-4xl font-black bg-gradient-to-r from-neon-pink via-neon-purple to-neon-cyan text-transparent bg-clip-text mb-2">
                        🎁 РЕФЕРАЛЬНАЯ ПРОГРАММА
                    </h1>
                    <p className="text-white/70 text-lg">
                        Приглашай друзей и получай бонусы
                    </p>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                    <GlassCard glow className="text-center animate-fade-in">
                        <div className="text-4xl mb-2">👥</div>
                        <div className="text-4xl font-black bg-gradient-to-r from-neon-cyan to-neon-blue text-transparent bg-clip-text mb-1">
                            {referralStats.total_referrals}
                        </div>
                        <p className="text-white/60 text-sm">Приглашено</p>
                    </GlassCard>

                    <GlassCard glow className="text-center animate-fade-in" style={{ animationDelay: '100ms' }}>
                        <div className="text-4xl mb-2">🎉</div>
                        <div className="text-4xl font-black bg-gradient-to-r from-neon-purple to-neon-pink text-transparent bg-clip-text mb-1">
                            {referralStats.bonus_days_earned}
                        </div>
                        <p className="text-white/60 text-sm">Дней получено</p>
                    </GlassCard>
                </div>

                {/* Referral Link */}
                <GlassCard variant="primary" glow className="mb-6 animate-fade-in" style={{ animationDelay: '200ms' }}>
                    <h3 className="text-lg font-bold text-white mb-3">Ваша реферальная ссылка</h3>

                    <div className="bg-black/30 rounded-xl p-4 mb-4 border border-white/10 overflow-x-auto">
                        <code className="text-neon-cyan text-sm font-mono break-all">
                            {referralStats.referral_link}
                        </code>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <Button
                            variant={copied ? 'solid' : 'neon'}
                            glow={!copied}
                            onClick={handleCopy}
                        >
                            {copied ? '✓ Скопировано' : '📋 Копировать'}
                        </Button>
                        <Button
                            variant="outline"
                            onClick={handleShare}
                        >
                            📤 Поделиться
                        </Button>
                    </div>
                </GlassCard>

                {/* How it works */}
                <GlassCard variant="secondary" className="mb-6 animate-fade-in" style={{ animationDelay: '300ms' }}>
                    <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                        <span className="text-2xl">🎯</span>
                        Как это работает
                    </h3>
                    <div className="space-y-4">
                        {[
                            {
                                step: '1',
                                icon: '🔗',
                                title: 'Поделитесь ссылкой',
                                desc: 'Отправьте реферальную ссылку друзьям',
                            },
                            {
                                step: '2',
                                icon: '✅',
                                title: 'Друг регистрируется',
                                desc: 'Ваш друг переходит по ссылке и регистрируется',
                            },
                            {
                                step: '3',
                                icon: '💰',
                                title: 'Друг покупает подписку',
                                desc: 'После первой покупки вы получаете бонус',
                            },
                            {
                                step: '4',
                                icon: '🎉',
                                title: 'Получите бонусы',
                                desc: '+7 дней к подписке и 10% от платежей',
                            },
                        ].map((item, i) => (
                            <div
                                key={i}
                                className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-neon-cyan/30 transition-all duration-200"
                            >
                                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-r from-neon-cyan to-neon-blue flex items-center justify-center text-white font-black shadow-neon-cyan">
                                    {item.step}
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="text-2xl">{item.icon}</span>
                                        <h4 className="font-bold text-white">{item.title}</h4>
                                    </div>
                                    <p className="text-white/60 text-sm">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </GlassCard>

                {/* Benefits */}
                <GlassCard variant="accent" className="animate-fade-in" style={{ animationDelay: '400ms' }}>
                    <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                        <span className="text-2xl">💎</span>
                        Ваши преимущества
                    </h3>
                    <div className="space-y-3">
                        {[
                            { icon: '🎁', text: '+7 дней за каждого приглашенного друга' },
                            { icon: '💰', text: '10% от всех платежей рефералов' },
                            { icon: '🚀', text: 'Безлимитное количество приглашений' },
                            { icon: '⭐', text: 'Бонусы начисляются автоматически' },
                        ].map((benefit, i) => (
                            <div
                                key={i}
                                className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10"
                            >
                                <div className="text-3xl">{benefit.icon}</div>
                                <p className="text-white/90">{benefit.text}</p>
                            </div>
                        ))}
                    </div>
                </GlassCard>
            </div>
        </div>
    )
}

function ReferralSkeleton() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-bg-primary via-bg-secondary to-bg-primary p-4 pb-20">
            <div className="relative z-10 max-w-2xl mx-auto">
                <div className="mb-8 text-center">
                    <Skeleton lines={2} className="w-64 mx-auto" />
                </div>
                <div className="grid grid-cols-2 gap-4 mb-6">
                    <Skeleton variant="card" />
                    <Skeleton variant="card" />
                </div>
                <Skeleton variant="card" className="mb-6" />
                <Skeleton variant="card" />
            </div>
        </div>
    )
}
