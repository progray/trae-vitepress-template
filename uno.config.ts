import { defineConfig, presetUno, presetAttributify } from 'unocss'

export default defineConfig({
  presets: [
    presetUno(),
    presetAttributify()
  ],
  shortcuts: {
    'glass-card': 'bg-white/10 dark:bg-black/10 backdrop-blur-md border border-white/20 dark:border-white/10 shadow-lg',
    'card-hover': 'transform transition-all duration-300 hover:scale-105 hover:shadow-xl',
    'status-pulse': 'animate-pulse'
  },
  theme: {
    colors: {
      status: {
        development: '#f59e0b',
        internal: '#8b5cf6',
        public: '#22c55e',
        archived: '#6b7280'
      }
    },
    animation: {
      'shimmer': 'shimmer 2s ease-in-out infinite',
      'breathing': 'breathing 2s ease-in-out infinite'
    },
    keyframes: {
      shimmer: {
        '0%': { transform: 'translateX(-100%)' },
        '100%': { transform: 'translateX(200%)' }
      },
      breathing: {
        '0%, 100%': { opacity: '1', transform: 'scale(1)' },
        '50%': { opacity: '0.7', transform: 'scale(1.1)' }
      }
    }
  }
})
