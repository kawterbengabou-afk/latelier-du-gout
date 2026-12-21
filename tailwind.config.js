/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        olive: {
          DEFAULT: '#1E2A1F',
          deep: '#182219',
          surface: '#243225',
          light: '#2D3E2E',
          muted: '#3A4B3B',
        },
        cream: {
          DEFAULT: '#F4EFE6',
          soft: '#EDE6D9',
          dark: '#E2D9C8',
          ink: '#222A23',
          muted: '#5A6158',
        },
        gold: {
          DEFAULT: '#C5A059',
          light: '#D4B475',
          dark: '#A88642',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        editorial: '0.22em',
        refined: '0.14em',
      },
    },
  },
  plugins: [],
};
