/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        'forest': {
          50: '#f6f7f3',
          100: '#e8ebe2',
          200: '#d1d7c5',
          300: '#b8c3a3',
          400: '#96a876',
          500: '#2d5a3d',
          600: '#1f3f2a',
          700: '#1a3423',
          800: '#0f1f15',
          900: '#0a120c',
        },
        'amber-warm': {
          50: '#fef9f0',
          100: '#fed8b3',
          200: '#fcc980',
          300: '#fbb94a',
          400: '#f5a623',
          500: '#e8941f',
          600: '#d67e0f',
          700: '#b86607',
          800: '#8a4b04',
          900: '#5c3302',
        },
      },
      fontFamily: {
        'serif': ['Crimson Text', 'Georgia', 'serif'],
        'body': ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
