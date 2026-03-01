/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      // ── Color Palette ─────────────────────────────────────────
      colors: {
        // Primary brand — electric blue
        brand: {
          50:  '#eef6ff',
          100: '#d9ecff',
          200: '#bbdcfe',
          300: '#8ec4fd',
          400: '#5aa2f9',
          500: '#3280f4',  // primary
          600: '#1e5fe4',
          700: '#1a4bca',
          800: '#1b3ea4',
          900: '#1c3882',
          950: '#141f57',
        },
        // Surface / background hierarchy
        surface: {
          950: '#050810',  // deepest bg
          900: '#0a0f1e',  // app bg
          800: '#0f1629',  // card bg
          700: '#151d36',  // elevated card
          600: '#1c2544',  // border / divider area
          500: '#243057',  // hover state
        },
        // Accent — green for P&L positive
        profit: {
          DEFAULT: '#22c55e',
          dim: '#16a34a',
        },
        // Accent — red for P&L negative
        loss: {
          DEFAULT: '#ef4444',
          dim: '#dc2626',
        },
        // Neutral text hierarchy
        text: {
          primary:   '#f1f5f9',
          secondary: '#94a3b8',
          muted:     '#475569',
          accent:    '#3280f4',
        },
      },

      // ── Typography ─────────────────────────────────────────────
      fontFamily: {
        sans:  ['Inter', 'system-ui', 'sans-serif'],
        mono:  ['JetBrains Mono', 'Fira Code', 'monospace'],
        display: ['Outfit', 'Inter', 'sans-serif'],
      },

      // ── Border Radius ──────────────────────────────────────────
      borderRadius: {
        'xl2': '1rem',
        'xl3': '1.5rem',
      },

      // ── Box Shadow ─────────────────────────────────────────────
      boxShadow: {
        'glow':      '0 0 20px rgba(50,128,244,0.25)',
        'glow-lg':   '0 0 40px rgba(50,128,244,0.35)',
        'card':      '0 4px 24px rgba(0,0,0,0.4)',
        'card-hover':'0 8px 40px rgba(0,0,0,0.6)',
      },

      // ── Animations ─────────────────────────────────────────────
      keyframes: {
        'fade-in': {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in': {
          from: { transform: 'translateX(-100%)' },
          to:   { transform: 'translateX(0)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 10px rgba(50,128,244,0.3)' },
          '50%':      { boxShadow: '0 0 25px rgba(50,128,244,0.6)' },
        },
      },
      animation: {
        'fade-in':    'fade-in 0.3s ease-out both',
        'slide-in':   'slide-in 0.3s ease-out both',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
