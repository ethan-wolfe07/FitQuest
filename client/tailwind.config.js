export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#6366f1', // Indigo
        secondary: '#ec4899', // Pink
        success: '#10b981', // Green
        warning: '#f59e0b', // Amber
        danger: '#ef4444', // Red
      },
      animation: {
        'pulse-scale': 'pulse-scale 0.6s ease-out',
        'level-up': 'level-up 1s cubic-bezier(0.34, 1.56, 0.64, 1)',
        'bounce-smooth': 'bounce-smooth 1s infinite',
      },
      keyframes: {
        'pulse-scale': {
          '0%': { transform: 'scale(0)', opacity: '1' },
          '100%': { transform: 'scale(1)', opacity: '0' },
        },
        'level-up': {
          '0%': { transform: 'scale(0) translateY(50px)', opacity: '0' },
          '50%': { opacity: '1' },
          '100%': { transform: 'scale(1) translateY(0)', opacity: '1' },
        },
        'bounce-smooth': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};
