/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        blood: {
          50: '#fff1f2',
          100: '#ffe4e6',
          200: '#fecdd3',
          300: '#fda4af',
          400: '#fb7185',
          500: '#f43f5e',
          600: '#e11d48',
          700: '#be123c',
          800: '#9f1239',
          900: '#881337',
          950: '#4c0519',
        },
        void: {
          50: '#1a0a0a',
          100: '#150808',
          200: '#110606',
          300: '#0d0404',
          400: '#0a0303',
          500: '#080202',
          600: '#060101',
          700: '#040101',
          800: '#020000',
          900: '#010000',
          950: '#000000',
        },
        ash: {
          50: '#f9fafb',
          100: '#f3f4f6',
          200: '#e5e7eb',
          300: '#d1d5db',
          400: '#9ca3af',
          500: '#6b7280',
          600: '#4b5563',
          700: '#374151',
          800: '#1f2937',
          900: '#111827',
          950: '#030712',
        },
      },
      fontFamily: {
        horror: ['Creepster', 'cursive'],
        body: ['Inter', 'sans-serif'],
      },
      animation: {
        'flicker': 'flicker 3s infinite',
        'pulse-red': 'pulse-red 2s infinite',
        'float': 'float 6s ease-in-out infinite',
        'glitch': 'glitch 0.5s infinite',
        'scanlines': 'scanlines 8s linear infinite',
      },
      keyframes: {
        flicker: {
          '0%, 100%': { opacity: 1 },
          '92%': { opacity: 1 },
          '93%': { opacity: 0.5 },
          '94%': { opacity: 1 },
          '96%': { opacity: 0.3 },
          '97%': { opacity: 1 },
        },
        'pulse-red': {
          '0%, 100%': { boxShadow: '0 0 5px #9f1239, 0 0 10px #9f1239' },
          '50%': { boxShadow: '0 0 20px #e11d48, 0 0 40px #be123c, 0 0 60px #9f1239' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glitch: {
          '0%': { textShadow: '-2px 0 #e11d48, 2px 0 #0ea5e9' },
          '25%': { textShadow: '2px 0 #e11d48, -2px 0 #0ea5e9' },
          '50%': { textShadow: '-1px 0 #e11d48, 1px 0 #0ea5e9' },
          '75%': { textShadow: '1px 0 #e11d48, -1px 0 #0ea5e9' },
          '100%': { textShadow: '-2px 0 #e11d48, 2px 0 #0ea5e9' },
        },
      },
      backgroundImage: {
        'horror-gradient': 'radial-gradient(ellipse at top, #1a0505 0%, #000000 70%)',
        'blood-drip': 'linear-gradient(to bottom, #9f1239, transparent)',
        'fog': 'radial-gradient(ellipse at center, rgba(30,0,0,0.8) 0%, transparent 70%)',
      },
    },
  },
  plugins: [],
}
