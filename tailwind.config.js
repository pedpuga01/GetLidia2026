/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#F00A28',
        'primary-dark': '#D20505',
        navy: '#0B132D',
        'navy-light': '#1a2340',
        gray: '#8D99AE',
        light: '#EDF2F4',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
      },
      fontFamily: {
        primary: ['Montserrat', 'sans-serif'],
      },
    },
  },
  plugins: [],
};