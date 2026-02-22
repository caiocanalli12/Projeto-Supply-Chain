export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-bg': '#BDDAB0',
        'military-green': '#566550',
      },
      fontFamily: {
        sans: ['Inter', 'Roboto', 'Montserrat', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
