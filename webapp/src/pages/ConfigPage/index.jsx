import { useState, useEffect } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import useStore from '../../app/store'
import GlassCard from '../../shared/ui/GlassCard'
import Button from '../../shared/ui/Button'
import Skeleton from '../../shared/ui/Skeleton'
import { hapticFeedback, showAlert } from '../../shared/lib/telegram'

export default function ConfigPage() {
    const { vpnConfig, isLoadingConfig, fetchVPNConfig } = useStore()
    const [copied, setCopied] = useState(false)
    const [expandedSection, setExpandedSection] = useState(null)

    useEffect(() => {
        fetchVPNConfig()
    }, [])

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(vpnConfig?.config_url || '')
            setCopied(true)
            hapticFeedback('success')

            setTimeout(() => setCopied(false), 2000)
        } catch (error) {
            showAlert('Не удалось скопировать')
        }
    }

    const toggleSection = (section) => {
        hapticFeedback('light')
        setExpandedSection(expandedSection === section ? null : section)
    }

    if (isLoadingConfig) {
        return <ConfigSkeleton />
    }

    if (!vpnConfig) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-bg-primary via-bg-secondary to-bg-primary p-4 pb-20 flex items-center justify-center">
                <GlassCard className="text-center max-w-md">
                    <div className="text-6xl mb-4">🔒</div>
                    <h2 className="text-2xl font-bold text-white mb-2">Нет конфигурации</h2>
                    <p className="text-white/70">Сначала оформите подписку</p>
                </GlassCard>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-bg-primary via-bg-secondary to-bg-primary p-4 pb-20">
            {/* Animated Background */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-neon-green/10 rounded-full blur-3xl animate-float" />
                <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-neon-cyan/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-2xl mx-auto">
                {/* Header */}
                <div className="mb-8 animate-slide-up">
                    <h1 className="text-4xl font-black bg-gradient-to-r from-neon-green via-neon-cyan to-neon-blue text-transparent bg-clip-text mb-2">
                        🔐 КОНФИГУРАЦИЯ
                    </h1>
                    <p className="text-white/70 text-lg">
                        Настройте VPN на своих устройствах
                    </p>
                </div>

                {/* QR Code */}
                <GlassCard glow className="mb-6 animate-fade-in">
                    <div className="text-center">
                        <h3 className="text-xl font-bold text-white mb-4">QR-код для быстрой настройки</h3>

                        <div className="relative inline-block p-6 bg-white rounded-2xl shadow-neon-cyan">
                            <QRCodeSVG
                                value={vpnConfig.config_url}
                                size={200}
                                level="H"
                                includeMargin
                            />

                            {/* Glow effect */}
                            <div className="absolute inset-0 bg-neon-cyan/20 rounded-2xl blur-xl -z-10 animate-pulse-slow" />
                        </div>

                        <p className="text-white/60 text-sm mt-4">
                            Отсканируйте в приложении V2Ray
                        </p>
                    </div>
                </GlassCard>

                {/* Config URL */}
                <GlassCard variant="secondary" className="mb-6 animate-fade-in" style={{ animationDelay: '100ms' }}>
                    <h3 className="text-lg font-bold text-white mb-3">Ссылка конфигурации</h3>

                    <div className="bg-black/30 rounded-xl p-4 mb-4 border border-white/10 overflow-x-auto">
                        <code className="text-neon-cyan text-sm font-mono break-all">
                            {vpnConfig.config_url}
                        </code>
                    </div>

                    <Button
                        variant={copied ? 'solid' : 'neon'}
                        glow={!copied}
                        onClick={handleCopy}
                        className="w-full"
                    >
                        {copied ? (
                            <>
                                <span className="text-2xl mr-2">✓</span>
                                Скопировано!
                            </>
                        ) : (
                            <>
                                <span className="text-2xl mr-2">📋</span>
                                Скопировать ссылку
                            </>
                        )}
                    </Button>
                </GlassCard>

                {/* Instructions */}
                <div className="space-y-3 animate-fade-in" style={{ animationDelay: '200ms' }}>
                    <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                        <span className="text-2xl">📖</span>
                        Инструкции по настройке
                    </h3>

                    {[
                        {
                            id: 'ios',
                            icon: '📱',
                            title: 'iOS / iPhone',
                            steps: [
                                'Установите приложение V2Box из App Store',
                                'Нажмите "+" → "Import from Clipboard"',
                                'Вставьте скопированную ссылку',
                                'Нажмите "Connect"',
                            ],
                        },
                        {
                            id: 'android',
                            icon: '🤖',
                            title: 'Android',
                            steps: [
                                'Установите V2RayNG из Google Play',
                                'Нажмите "+" → "Import config from clipboard"',
                                'Вставьте скопированную ссылку',
                                'Нажмите на конфигурацию для подключения',
                            ],
                        },
                        {
                            id: 'windows',
                            icon: '💻',
                            title: 'Windows',
                            steps: [
                                'Скачайте V2RayN с GitHub',
                                'Нажмите "Servers" → "Import from clipboard"',
                                'Вставьте скопированную ссылку',
                                'Нажмите правой кнопкой → "Set as active server"',
                            ],
                        },
                        {
                            id: 'mac',
                            icon: '🍎',
                            title: 'macOS',
                            steps: [
                                'Установите V2RayX',
                                'Нажмите "Configure" → "Import from clipboard"',
                                'Вставьте скопированную ссылку',
                                'Включите VPN в меню приложения',
                            ],
                        },
                    ].map((platform) => (
                        <GlassCard
                            key={platform.id}
                            variant="secondary"
                            className="cursor-pointer hover:border-neon-cyan/30"
                            onClick={() => toggleSection(platform.id)}
                        >
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="text-3xl">{platform.icon}</div>
                                    <div>
                                        <h4 className="font-bold text-white text-lg">{platform.title}</h4>
                                        <p className="text-white/60 text-sm">
                                            {expandedSection === platform.id ? 'Скрыть' : 'Показать'} инструкцию
                                        </p>
                                    </div>
                                </div>
                                <div className={`text-white/40 text-2xl transition-transform duration-300 ${expandedSection === platform.id ? 'rotate-180' : ''
                                    }`}>
                                    ▼
                                </div>
                            </div>

                            {expandedSection === platform.id && (
                                <div className="mt-4 pt-4 border-t border-white/10 space-y-3 animate-slide-down">
                                    {platform.steps.map((step, index) => (
                                        <div key={index} className="flex gap-3">
                                            <div className="flex-shrink-0 w-6 h-6 rounded-full bg-neon-cyan/20 text-neon-cyan flex items-center justify-center text-sm font-bold">
                                                {index + 1}
                                            </div>
                                            <p className="text-white/80 text-sm">{step}</p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </GlassCard>
                    ))}
                </div>

                {/* Tips */}
                <GlassCard variant="accent" className="mt-6 animate-fade-in" style={{ animationDelay: '300ms' }}>
                    <h3 className="font-bold text-lg text-white mb-3 flex items-center gap-2">
                        <span className="text-2xl">💡</span>
                        Полезные советы
                    </h3>
                    <ul className="space-y-2 text-white/80 text-sm">
                        <li className="flex items-start gap-2">
                            <span className="text-neon-green">✓</span>
                            <span>Используйте режим "Auto" для автоматического выбора сервера</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="text-neon-green">✓</span>
                            <span>Проверьте подключение на сайте 2ip.ru</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="text-neon-green">✓</span>
                            <span>При проблемах попробуйте переподключиться</span>
                        </li>
                    </ul>
                </GlassCard>
            </div>
        </div>
    )
}

function ConfigSkeleton() {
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
