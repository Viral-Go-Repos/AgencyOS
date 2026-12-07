/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        surface: {
          primary: '#FFFFFF',
          secondary: '#F0F2F5',
          subtle: '#F7F8FA',
        },
        brand: {
          emerald: '#25D366',
          emeraldHover: '#1EBE5D',
          deepTeal: '#075E54',
          teal: '#128C7E',
        },
        ink: {
          primary: '#111B21',
          muted: '#54656F',
        },
        border: {
          subtle: '#E9EDEF',
        },
      },
      boxShadow: {
        card: '0 2px 8px rgba(17, 27, 33, 0.06)',
        elevated: '0 8px 24px rgba(17, 27, 33, 0.08)',
      },
    },
  },
  plugins: [],
};
