/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Royal Mughal palette
        night: '#06120F',
        teal: '#0A2622',
        emerald: {
          DEFAULT: '#0E3B2E',
          deep: '#09241B',
          light: '#155943',
        },
        gold: {
          DEFAULT: '#D4AF37',
          light: '#EBCB6B',
          soft: '#F0D98A',
          dark: '#A8842A',
        },
        cream: '#F5ECD7',
        crimson: {
          DEFAULT: '#C1121F',
          light: '#E23A3A',
          dark: '#8E0D17',
        },
        saffron: '#E8A317',

        // --- Ember & Smoke (modern grill-house) palette ---
        char: '#141110',
        coal: '#1E1A17',
        ash: '#2B2521',
        smoke: { DEFAULT: '#A8A099', dim: '#6F675F' },
        bone: { DEFAULT: '#F4EFE9', dim: '#CFC8BF' },
        ember: { DEFAULT: '#FF6B2C', dark: '#D7401E' },
        amber: { DEFAULT: '#F5A524', light: '#FFC25E' },
      },
      fontFamily: {
        display: ['Cinzel', 'serif'],
        script: ['"Cormorant Garamond"', 'serif'],
        sans: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        // Ember & Smoke
        anton: ['Anton', 'Impact', 'sans-serif'],
        grotesk: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"Space Mono"', 'ui-monospace', 'monospace'],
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
        'gold-grad': 'linear-gradient(135deg, #F0D98A 0%, #D4AF37 45%, #A8842A 100%)',
        'emerald-grad': 'linear-gradient(160deg, #0E3B2E 0%, #0A2622 60%, #06120F 100%)',
        'radial-gold': 'radial-gradient(circle at 50% 0%, rgba(212,175,55,0.18), transparent 60%)',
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
