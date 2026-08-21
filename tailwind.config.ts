import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#07101F',
        panel: '#0C1A2B',
        line: '#1C3048',
        orange: '#F97316',
        cyan: '#22D3EE',
      },
      boxShadow: {
        glow: '0 18px 50px rgba(249, 115, 22, 0.15)',
        card: '0 12px 40px rgba(0, 0, 0, 0.22)',
      },
      backgroundImage: {
        grid: 'linear-gradient(rgba(34, 211, 238, 0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(34, 211, 238, 0.07) 1px, transparent 1px)',
      },
      animation: {
        'pulse-soft': 'pulse-soft 3s ease-in-out infinite',
        float: 'float 5s ease-in-out infinite',
      },
      keyframes: {
        'pulse-soft': { '0%, 100%': { opacity: '0.45' }, '50%': { opacity: '1' } },
        float: { '0%, 100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
      },
    },
  },
  plugins: [],
} satisfies Config
