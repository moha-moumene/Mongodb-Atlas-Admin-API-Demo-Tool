/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        mongodb: {
          green: '#00ED64',
          darkGreen: '#00684A',
          forest: '#023430',
          slate: '#1C2D38',
          navy: '#112733',
          mist: '#E8EDEB',
          white: '#FFFFFF',
          lavender: '#F9FBFA',
          gray: {
            100: '#F9FBFA',
            200: '#E8EDEB',
            300: '#C1C7C6',
            400: '#889397',
            500: '#5C6C75',
            600: '#3D4F58',
            700: '#1C2D38',
            800: '#112733',
            900: '#001E2B'
          }
        }
      },
      fontFamily: {
        'mongodb': ['Euclid Circular A', 'Akzidenz Grotesk BQ', 'system-ui', 'sans-serif']
      }
    },
  },
  plugins: [],
}
