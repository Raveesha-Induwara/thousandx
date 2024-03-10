/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./App.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primaryBlue: {
          DEFAULT: '#001899',
        },
        primaryYellow: {
          DEFAULT: '#FDD400',
        },
        primaryBlack: {
          DEFAULT: '#050505',
        },
        primaryWhite: {
          DEFAULT: '#F4F4F4',
        },
        primaryGrey: {
          DEFAULT: '#A7A7A7',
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
          DEFAULT: '#EFEFFA'
        }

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

