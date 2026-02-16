export function initTelegram() {
    const tg = window.Telegram.WebApp
    tg.ready()
    tg.expand()

    // Set header color
    tg.setHeaderColor('#0A0E1A')
    tg.setBackgroundColor('#0A0E1A')

    return tg
}

export function getTelegramUser() {
    return window.Telegram.WebApp.initDataUnsafe?.user
}

export function closeTelegram() {
    window.Telegram.WebApp.close()
}

export function hapticFeedback(type = 'medium') {
    const tg = window.Telegram.WebApp
    if (tg.HapticFeedback) {
        if (type === 'success' || type === 'error' || type === 'warning') {
            tg.HapticFeedback.notificationOccurred(type)
        } else {
            tg.HapticFeedback.impactOccurred(type)
        }
    }
}

export function showAlert(message) {
    window.Telegram.WebApp.showAlert(message)
}

export function showConfirm(message) {
    return new Promise((resolve) => {
        window.Telegram.WebApp.showConfirm(message, resolve)
    })
}

export function getTelegramTheme() {
    const tg = window.Telegram.WebApp
    return {
        colorScheme: tg.colorScheme,
        themeParams: tg.themeParams,
        isDark: tg.colorScheme === 'dark',
    }
}
