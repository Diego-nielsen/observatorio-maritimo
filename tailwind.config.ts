/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
            },
            colors: {
                ocean: {
                    50: '#e6f4ff',
                    100: '#b3dcff',
                    200: '#80c4ff',
                    300: '#4dacff',
                    400: '#1a94ff',
                    500: '#007be6',
                    600: '#005eb3',
                    700: '#004280',
                    800: '#00264d',
                    900: '#000f1a',
                },
                panel: {
                    bg: 'rgba(8, 14, 26, 0.85)',
                    border: 'rgba(0, 123, 230, 0.25)',
                    glow: 'rgba(0, 123, 230, 0.12)',
                },
            },
            backdropBlur: {
                xs: '2px',
            },
            boxShadow: {
                glass: '0 8px 32px 0 rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255,255,255,0.05)',
                glow: '0 0 20px rgba(0,123,230,0.3)',
            },
            animation: {
                'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'fade-in': 'fadeIn 0.4s ease-out',
                'slide-in': 'slideIn 0.35s ease-out',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideIn: {
                    '0%': { opacity: '0', transform: 'translateX(-12px)' },
                    '100%': { opacity: '1', transform: 'translateX(0)' },
                },
            },
        },
    },
    plugins: [],
}
