/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'custom-blue': {
          50: '#f0f9fc',
          100: '#e1f3f9',
          200: '#c3e7f3',
          300: '#a6d3e6',
          400: '#7bb8d9',
          500: '#5a9dcc',
          600: '#4682bf',
          700: '#3a6ba3',
          800: '#2f5687',
          900: '#24456b',
        },
        blue: {
          50: '#f0f7ff',
          100: '#e0efff',
          200: '#b9ddff',
          300: '#7cc4ff',
          400: '#36a7ff',
          500: '#0c8ce9',
          600: '#006ec7',
          700: '#0058a1',
          800: '#004785',
          900: '#1a3a5c',
        },
      },
    },
  },
  plugins: [],
};
