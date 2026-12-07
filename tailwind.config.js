/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        bg: {
          primary: '#080B14',
          surface: '#111827',
        },
        accent: {
          primary: '#8B5CF6',
          secondary: '#22D3EE',
        },
      },
    },
  },
  plugins: [],
};
