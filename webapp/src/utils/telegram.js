export function initTelegram() {
    const tg = window.Telegram.WebApp
    tg.ready()
    tg.expand()
    return tg
}

export function getTelegramUser() {
    return window.Telegram.WebApp.initDataUnsafe?.user
}

export function closeTelegram() {
    window.Telegram.WebApp.close()
}

export function showMainButton(text, onClick) {
    const tg = window.Telegram.WebApp
    tg.MainButton.setText(text)
    tg.MainButton.show()
    tg.MainButton.onClick(onClick)
}

export function hideMainButton() {
    window.Telegram.WebApp.MainButton.hide()
}

export function hapticFeedback(type = 'light') {
    window.Telegram.WebApp.HapticFeedback.impactOccurred(type)
}

export function showAlert(message) {
    window.Telegram.WebApp.showAlert(message)
}

export function showConfirm(message) {
    return new Promise((resolve) => {
        window.Telegram.WebApp.showConfirm(message, resolve)
    })
}
