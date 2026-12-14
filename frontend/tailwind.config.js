/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        wood: {
          50: '#FAF6F0',
          100: '#F4ECE1',
          200: '#E6D7C3',
          300: '#D2BA9C',
          400: '#B89871',
          500: '#9C7A4F',
          600: '#7F5E36',
          700: '#644726',
          800: '#4D341B',
          900: '#322010',
          950: '#1D1208',
        },
        amberwood: '#C87D32',
        forest: '#2A3B2F',
        gold: '#D4AF37'
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
