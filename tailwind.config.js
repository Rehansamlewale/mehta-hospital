/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Deep Forest Emerald (replaces any blue/indigo completely)
        navy: {
          DEFAULT: '#064E3B',
          50: '#ECFDF5',
          100: '#D1FAE5',
          200: '#A7F3D0',
          700: '#047857',
          800: '#064E3B',
          900: '#022C22',
        },
        // Vibrant Clinical Jade accent
        royal: {
          DEFAULT: '#059669',
          50: '#ECFDF5',
          100: '#D1FAE5',
          200: '#A7F3D0',
          300: '#6EE7B7',
          600: '#059669',
          700: '#047857',
        },
        // Warm Champagne Gold heritage accent
        gold: {
          DEFAULT: '#C88A1E',
          50: '#FFFBEB',
          100: '#FEF3C7',
          200: '#FDE68A',
          400: '#FBBF24',
          500: '#D97706',
          600: '#B45309',
        },
        // Deep Sage / Pine Teal secondary accent
        teal: {
          clinical: '#0F766E',
          50: '#F0FDFA',
          100: '#CCFBF1',
          200: '#99F6E4',
          300: '#5EEAD4',
          400: '#2DD4BF',
          600: '#0F766E',
          700: '#115E59',
        },
        // Emergency Crimson
        emergency: {
          DEFAULT: '#DC2626',
          50: '#FEF2F2',
          100: '#FEE2E2',
          200: '#FECACA',
          500: '#EF4444',
          600: '#DC2626',
          700: '#B91C1C',
        },
        // Warm Alabaster / Sage Mist surface
        slate: {
          surface: '#F6F9F7',
        },
      },
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', '"Noto Sans Devanagari"', '"Noto Sans Kannada"', 'system-ui', 'sans-serif'],
        sans: ['Inter', '"Noto Sans Devanagari"', '"Noto Sans Kannada"', 'system-ui', 'sans-serif'],
        devanagari: ['"Noto Sans Devanagari"', 'Mukta', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 14px 44px -14px rgba(6, 78, 59, 0.14)',
        card: '0 6px 26px -6px rgba(6, 78, 59, 0.08)',
        glow: '0 12px 32px -8px rgba(5, 150, 105, 0.32)',
        gold: '0 10px 28px -8px rgba(217, 119, 6, 0.32)',
      },
      animation: {
        marquee: 'marquee 32s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translate3d(0%, 0, 0)' },
          '100%': { transform: 'translate3d(-50%, 0, 0)' },
        },
      },
    },
  },
  plugins: [],
}
