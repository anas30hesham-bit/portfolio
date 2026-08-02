/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Tajawal', 'system-ui', 'sans-serif'],
        display: ['Cormorant Garamond', 'serif'],
      },
      colors: {
        sand: {
          50: '#faf8f5',
          100: '#f3ede4',
          200: '#e7dac9',
          300: '#d6c2a6',
          400: '#c2a37d',
          500: '#b08962',
          600: '#9a7450',
          700: '#7d5b41',
          800: '#5e4632',
          900: '#3d2f21',
        },
        ink: {
          50: '#f6f6f5',
          100: '#e7e7e5',
          200: '#d0d0cc',
          300: '#a8a8a2',
          400: '#7a7a72',
          500: '#56564f',
          600: '#3f3f39',
          700: '#2b2b27',
          800: '#1a1a17',
          900: '#0d0d0c',
        },
        accent: {
          50: '#fbf7ee',
          100: '#f4e9cf',
          200: '#e9d29c',
          300: '#dcb663',
          400: '#d09e3a',
          500: '#bd8721',
          600: '#a06d18',
          700: '#7d5217',
          800: '#5e3f17',
          900: '#3f2c12',
        },
      },
      letterSpacing: {
        widest: '0.25em',
      },
      animation: {
        'fade-up': 'fadeUp 0.8s ease-out forwards',
        'fade-in': 'fadeIn 1s ease-out forwards',
        'slow-zoom': 'slowZoom 20s ease-in-out infinite alternate',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slowZoom: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.08)' },
        },
      },
    },
  },
  plugins: [],
};
