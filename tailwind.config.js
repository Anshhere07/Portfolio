/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./script.js"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
        myFont: ['Poppins', 'sans-serif'],
      },
      colors: {
        baseBlack: '#070709',
        baseSurface: '#0D0D10',
        baseCard: '#121216',
        accentWhite: '#FFFFFF',
        accentBlue: '#38BDF8',
      },
    },
  },
  plugins: [],
};
