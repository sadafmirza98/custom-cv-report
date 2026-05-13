import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      colors: {
        void:    '#03030a',
        ink:     '#08080f',
        surface: '#0d0d1a',
        border:  'rgba(255,255,255,0.07)',
        cyan:    { DEFAULT: '#00d4aa', dim: '#00d4aa33' },
        violet:  { DEFAULT: '#7c3aed', dim: '#7c3aed33' },
        amber:   { DEFAULT: '#f59e0b', dim: '#f59e0b33' },
        rose:    { DEFAULT: '#ec4899', dim: '#ec489933' },
        blue:    { DEFAULT: '#3b82f6', dim: '#3b82f633' },
      },
      backgroundImage: {
        'grid-subtle': `
          linear-gradient(rgba(255,255,255,0.018) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.018) 1px, transparent 1px)
        `,
      },
      backgroundSize: {
        'grid': '60px 60px',
      },
      animation: {
        'pulse-slow':  'pulse 3s cubic-bezier(0.4,0,0.6,1) infinite',
        'spin-slow':   'spin 8s linear infinite',
        'float':       'float 6s ease-in-out infinite',
        'glow-pulse':  'glow-pulse 2s ease-in-out infinite',
        'scan':        'scan 3s linear infinite',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%':     { transform: 'translateY(-12px)' },
        },
        'glow-pulse': {
          '0%,100%': { opacity: '1', filter: 'brightness(1)' },
          '50%':     { opacity: '0.6', filter: 'brightness(1.4)' },
        },
        scan: {
          '0%':   { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
