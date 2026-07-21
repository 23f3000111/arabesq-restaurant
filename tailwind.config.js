/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Themed via CSS variables (RGB channels) — see src/index.css.
        // Flip with [data-theme='light'] on <html>.
        night: 'rgb(var(--c-night) / <alpha-value>)',
        teal: 'rgb(var(--c-teal) / <alpha-value>)',
        emerald: {
          DEFAULT: 'rgb(var(--c-emerald) / <alpha-value>)',
          deep: 'rgb(var(--c-emerald-deep) / <alpha-value>)',
          light: 'rgb(var(--c-emerald-light) / <alpha-value>)',
        },
        gold: {
          DEFAULT: 'rgb(var(--c-gold) / <alpha-value>)',
          light: 'rgb(var(--c-gold-light) / <alpha-value>)',
          soft: 'rgb(var(--c-gold-soft) / <alpha-value>)',
          dark: 'rgb(var(--c-gold-dark) / <alpha-value>)',
        },
        cream: 'rgb(var(--c-cream) / <alpha-value>)',
        crimson: {
          DEFAULT: 'rgb(var(--c-crimson) / <alpha-value>)',
          light: 'rgb(var(--c-crimson-light) / <alpha-value>)',
          dark: 'rgb(var(--c-crimson-dark) / <alpha-value>)',
        },
        saffron: 'rgb(var(--c-saffron) / <alpha-value>)',
      },
      fontFamily: {
        display: ['Cinzel', 'serif'],
        script: ['"Cormorant Garamond"', 'serif'],
        sans: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        arabic: ['Amiri', 'serif'],
      },
      fontWeight: {
        400: '400',
        500: '500',
        600: '600',
        700: '700',
        800: '800',
        900: '900',
      },
      boxShadow: {
        gold: '0 0 0 1px rgba(199,154,62,0.35), 0 18px 40px -18px rgba(199,154,62,0.55)',
        'gold-lg': '0 0 40px -8px rgba(199,154,62,0.45)',
        card: '0 24px 60px -28px rgba(0,0,0,0.75)',
        glow: '0 0 60px -12px rgba(232,163,23,0.5)',
      },
      backgroundImage: {
        'gold-grad': 'linear-gradient(135deg, #F0D98A 0%, #C79A3E 45%, #8C6B24 100%)',
        'emerald-grad': 'var(--grad-emerald)',
        'radial-gold': 'radial-gradient(circle at 50% 0%, rgba(199,154,62,0.18), transparent 60%)',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        floaty: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'spin-slow': {
          to: { transform: 'rotate(360deg)' },
        },
        rise: {
          '0%': { transform: 'translateY(40px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        steam: {
          '0%': { transform: 'translateY(0) scaleX(1)', opacity: '0' },
          '15%': { opacity: '0.5' },
          '100%': { transform: 'translateY(-60px) scaleX(1.6)', opacity: '0' },
        },
      },
      animation: {
        shimmer: 'shimmer 6s linear infinite',
        floaty: 'floaty 6s ease-in-out infinite',
        'spin-slow': 'spin-slow 28s linear infinite',
        rise: 'rise 0.7s cubic-bezier(0.22,1,0.36,1) both',
        steam: 'steam 4s ease-out infinite',
      },
    },
  },
  plugins: [],
}
