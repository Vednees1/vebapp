import { format, parseISO, differenceInDays } from 'date-fns'
import { ru } from 'date-fns/locale'

export function formatDate(dateString) {
    try {
        const date = typeof dateString === 'string' ? parseISO(dateString) : dateString
        return format(date, 'dd.MM.yyyy', { locale: ru })
    } catch {
        return dateString
    }
}

export function getDaysRemaining(endDate) {
    try {
        const end = typeof endDate === 'string' ? parseISO(endDate) : endDate
        const days = differenceInDays(end, new Date())
        return Math.max(0, days)
    } catch {
        return 0
    }
}

export function formatPrice(price) {
    return `${price} ⭐`
}

export function formatDuration(days) {
    if (days === 1) return '1 день'
    if (days < 5) return `${days} дня`
    if (days < 21) return `${days} дней`
    if (days === 30) return '1 месяц'
    if (days === 90) return '3 месяца'
    if (days === 180) return '6 месяцев'
    return `${days} дней`
}
