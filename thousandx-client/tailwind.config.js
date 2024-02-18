/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./App.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        colors: {
          PrimaryBlue: {DEFAULT: '#001899'},
          PrimaryYellow: {DEFAULT: '#FDD400'},
          PrimaryWhite: {DEFAULT: '#FAFAFA'}, //tailwind css -Zinc 50
          PrimaryLightGrey: {DEFAULT: '#EFEFFA'},
          PrimaryGrey: {DEFAULT: '#A7A7A7'},
          PrimaryBlack: {DEFAULT: '#050505'},
          SecondaryGrey: {DEFAULT: '#575959'},
        },
      },
    },
  },
  plugins: [],
};
