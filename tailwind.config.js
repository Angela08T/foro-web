/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#E0ECDE',
          100: '#CDE0C9',
          200: '#68B2A0',
          300: '#5A9D8C',
          400: '#4D8879',
          500: '#68B2A0',
          600: '#3F7366',
          700: '#2C6975',
          800: '#1F4E52',
          900: '#123339',
        },
        dark: {
          50: '#E0ECDE',
          100: '#CDE0C9',
          200: '#9BB3A8',
          300: '#6A8687',
          400: '#385966',
          500: '#062C45',
          600: '#052337',
          700: '#041A29',
          800: '#03121C',
          900: '#02090E',
        },
        accent: {
          teal: '#2C6975',
          mint: '#68B2A0',
          sage: '#CDE0C9',
          light: '#E0ECDE',
        }
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #062C45 0%, #2C6975 50%, #68B2A0 100%)',
        'gradient-card': 'linear-gradient(135deg, rgba(104, 178, 160, 0.15) 0%, rgba(44, 105, 117, 0.25) 100%)',
        'gradient-teal': 'linear-gradient(to bottom, #68B2A0, #5A9D8C)',
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(44, 105, 117, 0.3)',
        'glass-lg': '0 16px 48px 0 rgba(44, 105, 117, 0.4)',
        'neon-teal': '0 0 20px rgba(104, 178, 160, 0.5)',
      }
    },
  },
  plugins: [],
}
