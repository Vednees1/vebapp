export const theme = {
    colors: {
        bg: {
            primary: '#0A0E1A',
            secondary: '#111827',
            tertiary: '#1F2937',
        },
        glass: {
            light: 'rgba(255, 255, 255, 0.05)',
            medium: 'rgba(255, 255, 255, 0.08)',
            strong: 'rgba(255, 255, 255, 0.12)',
        },
        neon: {
            cyan: '#00F0FF',
            purple: '#A855F7',
            pink: '#EC4899',
            green: '#10B981',
            blue: '#3B82F6',
        },
        status: {
            active: '#10B981',
            expired: '#EF4444',
            pending: '#F59E0B',
        },
        text: {
            primary: '#FFFFFF',
            secondary: 'rgba(255, 255, 255, 0.7)',
            tertiary: 'rgba(255, 255, 255, 0.5)',
        },
    },

    spacing: {
        xs: '0.25rem',
        sm: '0.5rem',
        md: '1rem',
        lg: '1.5rem',
        xl: '2rem',
        '2xl': '3rem',
        '3xl': '4rem',
    },

    radius: {
        sm: '0.5rem',
        md: '1rem',
        lg: '1.5rem',
        xl: '2rem',
        full: '9999px',
    },

    transitions: {
        fast: '0.15s ease',
        base: '0.2s ease',
        slow: '0.3s ease',
    },
}

export const routes = {
    dashboard: '/',
    plans: '/plans',
    config: '/config',
    referral: '/referral',
}

export const PLAN_OPTIONS = [
    {
        days: 7,
        price: 100,
        emoji: '📅',
        badge: null,
        discount: null,
    },
    {
        days: 30,
        price: 350,
        emoji: '🔥',
        badge: 'Популярный',
        discount: null,
    },
    {
        days: 90,
        price: 900,
        emoji: '💎',
        badge: 'Выгодно',
        discount: 20,
    },
    {
        days: 180,
        price: 1600,
        emoji: '👑',
        badge: 'VIP',
        discount: 35,
    },
]
