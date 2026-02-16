import { useEffect, useState } from 'react'
import { getVPNConfig, getVPNQRCode } from '../services/api'
import { QRCodeSVG } from 'qrcode.react'
import { hapticFeedback, showAlert } from '../utils/telegram'

export default function Config() {
    const [config, setConfig] = useState(null)
    const [qrCode, setQrCode] = useState(null)
    const [loading, setLoading] = useState(true)
    const [showInstructions, setShowInstructions] = useState(false)
    const [copied, setCopied] = useState(false)

    useEffect(() => {
        loadConfig()
    }, [])

    const loadConfig = async () => {
        try {
            const [configData, qrData] = await Promise.all([
                getVPNConfig(),
                getVPNQRCode()
            ])
            setConfig(configData)
            setQrCode(qrData.qr_code)
        } catch (error) {
            console.error('Failed to load config:', error)
            showAlert('Нет активной VPN конфигурации')
        } finally {
            setLoading(false)
        }
    }

    const copyToClipboard = (text) => {
        navigator.clipboard.writeText(text)
        hapticFeedback('success')
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
        showAlert('Скопировано!')
    }

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900">
                <div className="text-center">
                    <div className="relative">
                        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-green-400 mx-auto"></div>
                        <div className="absolute top-0 left-0 right-0 bottom-0 flex items-center justify-center">
                            <div className="animate-pulse text-3xl">🔐</div>
                        </div>
                    </div>
                    <p className="text-white mt-4 font-semibold animate-pulse">Загрузка конфигурации...</p>
                </div>
            </div>
        )
    }

    if (!config) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 p-4">
                <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl max-w-md w-full text-center animate-fade-in">
                    <div className="text-8xl mb-6 animate-bounce">🔒</div>
                    <h2 className="text-3xl font-bold text-white mb-4">
                        Нет конфигурации
                    </h2>
                    <p className="text-white/80 text-lg">
                        Вам нужна активная подписка для доступа к VPN конфигурации
                    </p>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 p-4 pb-20">
            {/* Animated Background */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-green-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-slow"></div>
                <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
            </div>

            {/* Content */}
            <div className="relative z-10">
                <div className="mb-6 text-center animate-slide-up">
                    <div className="inline-block bg-gradient-to-r from-green-400 via-emerald-500 to-teal-600 text-transparent bg-clip-text mb-2">
                        <h1 className="text-4xl font-black tracking-tight">
                            🔐 КОНФИГУРАЦИЯ 🔐
                        </h1>
                    </div>
                    <p className="text-white/90 text-lg font-medium">
                        Используйте эту конфигурацию для подключения
                    </p>
                </div>

                {/* QR Code Card */}
                <div className="mb-6 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-6 border border-white/20 shadow-2xl text-center animate-fade-in">
                    <h3 className="font-bold text-2xl text-white mb-4 flex items-center justify-center gap-2">
                        <span className="text-3xl">📱</span>
                        Сканируйте QR-код
                    </h3>
                    <div className="bg-white p-6 rounded-2xl inline-block shadow-2xl">
                        {qrCode ? (
                            <img src={qrCode} alt="VPN QR Code" className="w-64 h-64 mx-auto" />
                        ) : (
                            <QRCodeSVG value={config.config_url} size={256} />
                        )}
                    </div>
                    <p className="text-white/70 text-sm mt-4 font-medium">
                        Откройте приложение VPN и отсканируйте код
                    </p>
                </div>

                {/* Configuration URL Card */}
                <div className="mb-6 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-6 border border-white/20 shadow-2xl animate-fade-in" style={{ animationDelay: '100ms' }}>
                    <h3 className="font-bold text-2xl text-white mb-4 flex items-center gap-2">
                        <span className="text-3xl">🔗</span>
                        URL конфигурации
                    </h3>
                    <div className="bg-gradient-to-r from-gray-900/50 to-gray-800/50 p-4 rounded-2xl mb-4 border border-white/10">
                        <code className="text-xs text-green-400 break-all font-mono">
                            {config.config_url}
                        </code>
                    </div>
                    <button
                        onClick={() => copyToClipboard(config.config_url)}
                        className={`w-full py-4 rounded-2xl font-bold text-lg transition-all duration-300 ${copied
                                ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white'
                                : 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700'
                            } shadow-lg hover:shadow-2xl active:scale-95`}
                    >
                        {copied ? '✓ Скопировано!' : '📋 Копировать конфигурацию'}
                    </button>
                </div>

                {/* Connection Details Card */}
                <div className="mb-6 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-6 border border-white/20 shadow-2xl animate-fade-in" style={{ animationDelay: '200ms' }}>
                    <h3 className="font-bold text-2xl text-white mb-4 flex items-center gap-2">
                        <span className="text-3xl">ℹ️</span>
                        Детали подключения
                    </h3>
                    <div className="space-y-3">
                        <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                            <p className="text-white/60 text-sm mb-1">UUID</p>
                            <code className="text-white font-mono text-sm break-all">
                                {config.uuid}
                            </code>
                        </div>
                        <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                            <p className="text-white/60 text-sm mb-1">Email</p>
                            <code className="text-white font-mono text-sm">
                                {config.email}
                            </code>
                        </div>
                    </div>
                </div>

                {/* Instructions Card */}
                <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-6 border border-white/20 shadow-2xl animate-fade-in" style={{ animationDelay: '300ms' }}>
                    <button
                        onClick={() => {
                            setShowInstructions(!showInstructions)
                            hapticFeedback('light')
                        }}
                        className="w-full flex items-center justify-between group"
                    >
                        <h3 className="font-bold text-2xl text-white flex items-center gap-2">
                            <span className="text-3xl">📖</span>
                            Инструкция по установке
                        </h3>
                        <div className={`text-3xl transition-transform duration-300 ${showInstructions ? 'rotate-180' : ''}`}>
                            ▼
                        </div>
                    </button>

                    {showInstructions && (
                        <div className="mt-6 space-y-6 animate-slide-down">
                            {[
                                {
                                    platform: '📱 iOS',
                                    icon: '🍎',
                                    steps: [
                                        'Скачайте v2rayNG или Shadowrocket',
                                        'Нажмите "+" для добавления конфигурации',
                                        'Отсканируйте QR-код или вставьте URL',
                                        'Подключитесь и наслаждайтесь!'
                                    ]
                                },
                                {
                                    platform: '🤖 Android',
                                    icon: '🤖',
                                    steps: [
                                        'Скачайте v2rayNG из Play Store',
                                        'Нажмите кнопку "+"',
                                        'Выберите "Импорт из QR" или "Ручной ввод"',
                                        'Подключитесь к VPN'
                                    ]
                                },
                                {
                                    platform: '💻 Windows/Mac',
                                    icon: '🖥️',
                                    steps: [
                                        'Скачайте v2rayN (Windows) или V2RayX (Mac)',
                                        'Добавьте сервер из буфера обмена',
                                        'Запустите подключение'
                                    ]
                                }
                            ].map((guide, index) => (
                                <div key={index} className="bg-white/5 rounded-2xl p-5 border border-white/10 hover:bg-white/10 transition-all duration-300">
                                    <h4 className="font-bold text-xl text-white mb-4 flex items-center gap-2">
                                        <span className="text-3xl">{guide.icon}</span>
                                        {guide.platform}
                                    </h4>
                                    <ol className="space-y-2">
                                        {guide.steps.map((step, i) => (
                                            <li key={i} className="flex items-start gap-3 text-white/90">
                                                <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full w-7 h-7 flex items-center justify-center font-bold text-sm flex-shrink-0 mt-0.5">
                                                    {i + 1}
                                                </div>
                                                <span className="flex-1">{step}</span>
                                            </li>
                                        ))}
                                    </ol>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
