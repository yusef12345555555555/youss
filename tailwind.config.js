/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          0: '#05060a',
          50: '#0a0c14',
          100: '#0e1119',
          200: '#151926',
          300: '#1e2433',
          400: '#2d3548',
          500: '#475569',
          600: '#64748b',
        },
        teal: {
          50: '#ecfeff',
          100: '#cffafe',
          200: '#a5f3fc',
          300: '#67e8f9',
          400: '#22d3ee',
          500: '#06b6d4',
          600: '#0891b2',
          700: '#0e7490',
          800: '#155e75',
          900: '#164e63',
        },
        amber: {
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
        },
      },
      fontFamily: {
        display: ['Cairo', 'Tajawal', 'sans-serif'],
        body: ['IBM Plex Sans Arabic', 'Tajawal', 'sans-serif'],
        mono: ['IBM Plex Sans Arabic', 'monospace'],
      },
      letterSpacing: {
        widest: '0.25em',
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'float-soft': 'float-soft 6s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
        'fade-up': 'fade-up 0.9s cubic-bezier(0.22,1,0.36,1) both',
        'scale-in': 'scale-in 0.8s cubic-bezier(0.22,1,0.36,1) both',
        'breathe': 'breathe 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
