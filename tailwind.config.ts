import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        sora: ['Sora', 'sans-serif'],
      },
      colors: {
        brand: '#6c63ff',
        'brand-light': '#8b7fff',
        surface: '#161b22',
        'surface-deep': '#0d1117',
        'surface-hover': '#21262d',
        'border-subtle': '#30363d',
        'text-dim': '#8b949e',
        'text-body': '#c9d1d9',
        'text-heading': '#f0f6fc',
        'bg-base': '#0e1117',
        success: '#51cf66',
        'success-light': '#69db7c',
        warning: '#ffd43b',
        error: '#ff6b6b',
        orange: '#ff9f43',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideUp: {
          from: { transform: 'translateY(20px)', opacity: '0' },
          to: { transform: 'translateY(0)', opacity: '1' },
        },
        pulseOpacity: {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 0.3s ease',
        slideUp: 'slideUp 0.3s ease',
        pulseOpacity: 'pulseOpacity 1.5s infinite',
      },
    },
  },
  plugins: [],
};

export default config;
