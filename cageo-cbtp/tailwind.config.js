/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#0D47A1',
        secondary: '#1565C0',
        accent: '#F9A825',
        dark: '#1A1A2E',
        light: '#E3F2FD',
        white: '#FFFFFF',
      },
    },
  },
  plugins: [],
}

