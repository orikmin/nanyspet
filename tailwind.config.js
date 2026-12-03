/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'Plus Jakarta Sans',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'sans-serif',
        ],
        serif: [
          'Fraunces',
          'Georgia',
          'serif',
        ],
      },
      colors: {
        cream: {
          DEFAULT: '#FDFBF7',
          soft: '#F9F5ED',
        },
        sand: {
          50: '#FAF7F0',
          100: '#F4EFE6',
          200: '#EAE1D2',
          300: '#DED3C1',
          400: '#C8B9A0',
        },
        botanical: {
          50: '#EDF6F1',
          100: '#D6EBDF',
          500: '#3A6B56',
          600: '#2E7D5B',
          700: '#1F5A41',
          800: '#174431',
          900: '#102F22',
        },
        honey: {
          50: '#FDF8E6',
          100: '#FAF0CC',
          300: '#F5D576',
          400: '#E9B949',
          500: '#C99326',
        },
        ink: {
          DEFAULT: '#18241E',
          secondary: '#46574E',
          muted: '#63756B',
        },
      },
      boxShadow: {
        subtle: '0 1px 2px 0 rgb(24 36 30 / 0.04), 0 1px 3px 0 rgb(24 36 30 / 0.05)',
        card: '0 6px 18px -4px rgb(24 36 30 / 0.06), 0 2px 6px -2px rgb(24 36 30 / 0.04)',
        elevated: '0 16px 32px -8px rgb(24 36 30 / 0.10), 0 4px 10px -4px rgb(24 36 30 / 0.05)',
      },
    },
  },
  plugins: [],
}
