/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./App.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primaryBlue: {
          DEFAULT: '#001899',
        },
        secondaryBlue: {
          DEFAULT: '#4169e1',
        },
        primaryBlack: {
          DEFAULT: '#050505',
        },
        secondaryBlack: {
          DEFAULT: '#2C2B2B',
        },
        primaryYellow: {
          DEFAULT: '#FDD400',
        },
        primaryWhite: {
          DEFAULT: '#FFFFFF',
        },
        primaryGrey: {
          DEFAULT: '#3C3E46',
        },
        primaryLightGrey: {
          DEFAULT: '#EFEFFA',
        },
        SecondaryGrey: {
          DEFAULT: '#575959',
        },
        ThirdGrey: {
          DEFAULT: '#EEEEEE',
        },
        SecondaryBlue: {
          DEFAULT: '#EFEFFA',
        },
        SecondaryGreen: {
          DEFAULT: '#00889C',
        },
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
