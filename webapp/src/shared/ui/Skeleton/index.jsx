import clsx from 'clsx'

export default function Skeleton({
    variant = 'text',
    lines = 1,
    className
}) {
    if (variant === 'card') {
        return (
            <div className={clsx('animate-pulse', className)}>
                <div className="bg-white/5 rounded-2xl p-6 space-y-4">
                    <div className="h-6 bg-white/10 rounded-lg w-3/4" />
                    <div className="h-4 bg-white/10 rounded-lg w-1/2" />
                    <div className="h-20 bg-white/10 rounded-lg" />
                </div>
            </div>
        )
    }

    if (variant === 'text') {
        return (
            <div className={clsx('animate-pulse space-y-2', className)}>
                {Array.from({ length: lines }).map((_, i) => (
                    <div
                        key={i}
                        className="h-4 bg-white/10 rounded-lg"
                        style={{ width: i === lines - 1 ? '60%' : '100%' }}
                    />
                ))}
            </div>
        )
    }

    if (variant === 'circle') {
        return (
            <div className={clsx('animate-pulse', className)}>
                <div className="w-12 h-12 bg-white/10 rounded-full" />
            </div>
        )
    }

    return null
}
