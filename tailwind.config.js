/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#C9A84C',
          light: '#E8C96A',
          dark: '#8B6914',
        },
        dark: {
          DEFAULT: '#0a0a0a',
          2: '#111111',
          3: '#1a1a1a',
        }
      },
      fontFamily: {
        sans: ['Segoe UI', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.4em',
        widest3: '0.6em',
      }
    },
  },
  plugins: [],
}