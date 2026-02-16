/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                // Background
                bg: {
                    primary: '#0A0E1A',
                    secondary: '#111827',
                    tertiary: '#1F2937',
                },
                // Glass
                glass: {
                    light: 'rgba(255, 255, 255, 0.05)',
                    medium: 'rgba(255, 255, 255, 0.08)',
                    strong: 'rgba(255, 255, 255, 0.12)',
                },
                // Neon accents
                neon: {
                    cyan: '#00F0FF',
                    purple: '#A855F7',
                    pink: '#EC4899',
                    green: '#10B981',
                    blue: '#3B82F6',
                },
                // Status
                status: {
                    active: '#10B981',
                    expired: '#EF4444',
                    pending: '#F59E0B',
                },
            },
            fontFamily: {
                sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
            },
            fontSize: {
                'display': ['3.5rem', { lineHeight: '1.1', fontWeight: '800' }],
            },
            borderRadius: {
                'xl': '1rem',
                '2xl': '1.5rem',
                '3xl': '2rem',
            },
            backdropBlur: {
                'glass': '20px',
            },
            boxShadow: {
                'glass': '0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
                'neon-cyan': '0 0 10px #00F0FF, 0 0 20px #00F0FF, 0 0 40px #00F0FF',
                'neon-purple': '0 0 10px #A855F7, 0 0 20px #A855F7, 0 0 40px #A855F7',
                'neon-pink': '0 0 10px #EC4899, 0 0 20px #EC4899, 0 0 40px #EC4899',
                'neon-green': '0 0 10px #10B981, 0 0 20px #10B981, 0 0 40px #10B981',
            },
            animation: {
                'fade-in': 'fadeIn 0.3s ease-in-out',
                'slide-up': 'slideUp 0.3s ease-out',
                'slide-down': 'slideDown 0.3s ease-out',
                'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'glow': 'glow 2s ease-in-out infinite',
                'gradient': 'gradient 15s ease infinite',
                'float': 'float 6s ease-in-out infinite',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0', transform: 'scale(0.95)' },
                    '100%': { opacity: '1', transform: 'scale(1)' },
                },
                slideUp: {
                    '0%': { transform: 'translateY(30px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
                slideDown: {
                    '0%': { transform: 'translateY(-30px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
                glow: {
                    '0%, 100%': { boxShadow: '0 0 20px rgba(0, 240, 255, 0.5)' },
                    '50%': { boxShadow: '0 0 40px rgba(0, 240, 255, 0.8)' },
                },
                gradient: {
                    '0%, 100%': { backgroundPosition: '0% 50%' },
                    '50%': { backgroundPosition: '100% 50%' },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-20px)' },
                },
            },
        },
    },
    plugins: [],
}
