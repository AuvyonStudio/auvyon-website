/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0a0a0c',
        graphite: {
          900: '#0d0e11',
          800: '#121317',
          700: '#181a1f',
          600: '#1e2128',
          500: '#262a32',
          400: '#3a3f4a',
        },
        steel: {
          500: '#5a606c',
          400: '#7a808c',
          300: '#9aa0ac',
          200: '#c2c7d0',
        },
        silver: '#e5e7eb',
      },
      fontFamily: {
        display: ['Sora', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.04em',
        tighter: '-0.02em',
        ultra: '0.28em',
      },
      animation: {
        'fade-up': 'fadeUp 0.8s cubic-bezier(0.22,1,0.36,1) forwards',
        'fade-in': 'fadeIn 1s ease forwards',
        float: 'float 9s ease-in-out infinite',
        'float-slow': 'floatSlow 14s ease-in-out infinite',
        drift: 'drift 12s ease-in-out infinite',
        shimmer: 'shimmer 6s ease-in-out infinite',
        sweep: 'sweep 11s cubic-bezier(0.4,0,0.2,1) infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(28px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-14px) rotate(1.2deg)' },
        },
        floatSlow: {
          '0%,100%': { transform: 'translateY(0) translateX(0)' },
          '50%': { transform: 'translateY(10px) translateX(-8px)' },
        },
        drift: {
          '0%,100%': { transform: 'translate3d(0,0,0)' },
          '50%': { transform: 'translate3d(0,18px,0)' },
        },
        shimmer: {
          '0%,100%': { opacity: '0.4' },
          '50%': { opacity: '0.85' },
        },
        sweep: {
          '0%': { transform: 'translateX(-120%) skewX(-12deg)' },
          '55%,100%': { transform: 'translateX(220%) skewX(-12deg)' },
        },
      },
    },
  },
  plugins: [],
};
