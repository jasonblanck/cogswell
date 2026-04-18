/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        navy: {
          950: '#050b17',
          900: '#0a1628',
          800: '#0f2540',
          700: '#15314f',
          600: '#1d3f63',
          500: '#274f7a',
        },
        slate: {
          975: '#060a12',
        },
        gold: {
          50: '#faf5e6',
          100: '#f1e6c0',
          200: '#e4cf8a',
          300: '#d4b65f',
          400: '#c9a961',
          500: '#b8934a',
          600: '#9c7a36',
          700: '#7a5f28',
        },
        ivory: '#f5f1e8',
        emerald: {
          accent: '#a7d7b8',
        },
        crimson: {
          accent: '#d48a7a',
        },
      },
      boxShadow: {
        'inner-gold': 'inset 0 0 0 1px rgba(201, 169, 97, 0.25)',
        'elev-lg': '0 20px 60px -20px rgba(0,0,0,0.55)',
      },
      backgroundImage: {
        'vignette': 'radial-gradient(ellipse at top, rgba(29,63,99,0.18), transparent 60%)',
        'brass': 'linear-gradient(135deg, #d4b65f 0%, #b8934a 45%, #9c7a36 100%)',
      },
      keyframes: {
        pulseGold: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(201,169,97,0.45)' },
          '50%': { boxShadow: '0 0 0 8px rgba(201,169,97,0)' },
        },
        tickerPulse: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.55' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        pulseGold: 'pulseGold 2.4s ease-in-out infinite',
        tickerPulse: 'tickerPulse 1.6s ease-in-out infinite',
        shimmer: 'shimmer 4s linear infinite',
      },
    },
  },
  plugins: [],
};
