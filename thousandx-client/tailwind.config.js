/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./App.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primaryBlue: '#001899',
        secondaryBlue: '#4169e1',
        primaryBlack: '#050505',
        secondaryBlack: '#2C2B2B',
        primaryYellow: '#FDD400',
        primaryWhite: '#FFFFFF',
        primaryGrey: '#3C3E46',
        primaryLightGrey: '#EFEFFA',
        SecondaryGrey: '#575959',
        ThirdGrey: '#EEEEEE',
        SecondaryBlue: '#EFEFFA',
        SecondaryGreen: '#00889C',
        SecondaryYellow: '#EAB308',
      },
      flex: {
        0.2: '0.2',
        0.3: '0.3',
        0.5: '0.5',
        0.7: '0.7',
        0.9: '0.9',
      },
    },
  },
  plugins: [],
};
