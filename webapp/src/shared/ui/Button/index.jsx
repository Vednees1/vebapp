import clsx from 'clsx'

export default function Button({
    children,
    variant = 'neon',
    size = 'md',
    glow = false,
    loading = false,
    disabled = false,
    className,
    onClick,
    ...props
}) {
    const variants = {
        neon: 'bg-gradient-to-r from-neon-cyan to-neon-blue text-white hover:shadow-neon-cyan',
        ghost: 'bg-transparent border-2 border-white/20 text-white hover:border-neon-cyan hover:text-neon-cyan',
        outline: 'bg-transparent border-2 border-neon-cyan text-neon-cyan hover:bg-neon-cyan hover:text-bg-primary',
        solid: 'bg-white/10 text-white hover:bg-white/20',
    }

    const sizes = {
        sm: 'px-4 py-2 text-sm',
        md: 'px-6 py-3 text-base',
        lg: 'px-8 py-4 text-lg',
    }

    const handleClick = (e) => {
        if (loading || disabled) return

        // Haptic feedback
        if (window.Telegram?.WebApp) {
            window.Telegram.WebApp.HapticFeedback.impactOccurred('medium')
        }

        onClick?.(e)
    }

    return (
        <button
            className={clsx(
                // Base styles
                'rounded-xl font-semibold',
                'transition-all duration-200',
                'active:scale-95',

                // Variant
                variants[variant],

                // Size
                sizes[size],

                // Glow
                glow && 'shadow-neon-cyan',

                // States
                (loading || disabled) && 'opacity-50 cursor-not-allowed',
                !loading && !disabled && 'hover:-translate-y-0.5',

                // Custom classes
                className
            )}
            onClick={handleClick}
            disabled={loading || disabled}
            {...props}
        >
            {loading ? (
                <div className="flex items-center justify-center gap-2">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Загрузка...</span>
                </div>
            ) : (
                children
            )}
        </button>
    )
}
