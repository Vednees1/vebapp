import clsx from 'clsx'

export default function StatusBadge({
    status,
    pulse = false,
    className
}) {
    const config = {
        active: {
            bg: 'bg-status-active/20',
            text: 'text-status-active',
            border: 'border-status-active/30',
            icon: '🟢',
            label: 'Активна',
        },
        expired: {
            bg: 'bg-status-expired/20',
            text: 'text-status-expired',
            border: 'border-status-expired/30',
            icon: '🔴',
            label: 'Истекла',
        },
        pending: {
            bg: 'bg-status-pending/20',
            text: 'text-status-pending',
            border: 'border-status-pending/30',
            icon: '🟡',
            label: 'Ожидание',
        },
    }

    const { bg, text, border, icon, label } = config[status] || config.pending

    return (
        <div
            className={clsx(
                'inline-flex items-center gap-2 px-4 py-2 rounded-full',
                'border font-semibold text-sm',
                bg,
                text,
                border,
                pulse && 'animate-pulse',
                className
            )}
        >
            <span className={pulse ? 'animate-pulse-slow' : ''}>{icon}</span>
            <span>{label}</span>
        </div>
    )
}
