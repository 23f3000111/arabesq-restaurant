/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        night: '#120D08',
        teal: '#1C140D',
        emerald: {
          DEFAULT: '#2A1F14',
          deep: '#160F09',
          light: '#3A2B1B',
        },
        gold: {
          DEFAULT: '#C79A3E',
          light: '#E4C36A',
          soft: '#F0D98A',
          dark: '#8C6B24',
        },
        cream: '#F4EEE2',
        crimson: {
          DEFAULT: '#B0532B',
          light: '#C86B3E',
          dark: '#7E3A1C',
        },
        saffron: '#E8A317',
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
        gold: '0 0 0 1px rgba(212,175,55,0.35), 0 18px 40px -18px rgba(212,175,55,0.55)',
        'gold-lg': '0 0 40px -8px rgba(212,175,55,0.45)',
        card: '0 24px 60px -28px rgba(0,0,0,0.75)',
        glow: '0 0 60px -12px rgba(232,163,23,0.5)',
      },
      backgroundImage: {
        'gold-grad': 'linear-gradient(135deg, #F0D98A 0%, #C79A3E 45%, #8C6B24 100%)',
        'emerald-grad': 'linear-gradient(160deg, #2A1F14 0%, #1C140D 60%, #120D08 100%)',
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
