/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [ "./src/**/*.{js,jsx,ts,tsx}"

  ],
  theme: {
    extend: {
      colors: {
        brandPink: '#BF587A',
      },
    },
    fontFamily:{
      'hero-font': 'Roboto'
    }
  },
  plugins: [],
}

