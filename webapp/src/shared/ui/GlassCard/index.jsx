import clsx from 'clsx'

export default function GlassCard({
    children,
    className,
    variant = 'primary',
    glow = false,
    border = true,
    onClick,
    ...props
}) {
    const variants = {
        primary: 'bg-glass-light',
        secondary: 'bg-glass-medium',
        accent: 'bg-glass-strong',
    }

    return (
        <div
            className={clsx(
                // Base styles
                'backdrop-blur-glass rounded-2xl p-6',
                'transition-all duration-300',

                // Variant
                variants[variant],

                // Border
                border && 'border border-white/10',

                // Glow
                glow && 'shadow-glass',

                // Hover
                onClick && 'cursor-pointer hover:scale-[1.02] hover:border-neon-cyan/50',

                // Custom classes
                className
            )}
            onClick={onClick}
            {...props}
        >
            {children}
        </div>
    )
}
