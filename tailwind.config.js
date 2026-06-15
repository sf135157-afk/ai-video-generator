/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#534AB7',
        secondary: '#EEEDFE',
        background: {
          primary: '#FFFFFF',
          secondary: '#F8F7FB',
          tertiary: '#F0EFFF',
        },
        text: {
          primary: '#1F1A37',
          secondary: '#696171',
          tertiary: '#A8A0BA',
        },
        border: {
          primary: '#E8E4F0',
          secondary: '#DDD7E8',
          tertiary: '#D0C8E0',
        },
      },
      borderRadius: {
        lg: '12px',
        md: '8px',
        sm: '4px',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
