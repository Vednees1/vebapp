import clsx from 'clsx'

export default function ProgressBar({
    value,
    max = 100,
    variant = 'neon',
    animated = true,
    showLabel = true,
    className,
}) {
    const percentage = Math.min((value / max) * 100, 100)

    const variants = {
        neon: 'bg-gradient-to-r from-neon-cyan to-neon-blue',
        green: 'bg-gradient-to-r from-neon-green to-emerald-400',
        purple: 'bg-gradient-to-r from-neon-purple to-purple-400',
        pink: 'bg-gradient-to-r from-neon-pink to-pink-400',
    }

    return (
        <div className={clsx('w-full', className)}>
            {showLabel && (
                <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-white/70">Прогресс</span>
                    <span className="text-sm font-semibold text-white">
                        {Math.round(percentage)}%
                    </span>
                </div>
            )}

            <div className="h-3 bg-white/5 rounded-full overflow-hidden backdrop-blur-sm border border-white/10">
                <div
                    className={clsx(
                        'h-full rounded-full transition-all duration-500',
                        variants[variant],
                        animated && 'shadow-neon-cyan'
                    )}
                    style={{ width: `${percentage}%` }}
                />
            </div>
        </div>
    )
}
