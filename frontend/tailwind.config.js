export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#FFF0F3', 100: '#FFD6DE', 200: '#FFADBD',
          300: '#FF859C', 400: '#FF5C7B', 500: '#E8002D',
          600: '#CC0027', 700: '#A60020', 800: '#800019',
          900: '#590011', 950: '#33000A',
        },
        accent: {
          50: '#FFFDF0', 100: '#FFF9CC', 200: '#FFF499',
          300: '#FFEF66', 400: '#FFE933', 500: '#FFD700',
          600: '#E6C200', 700: '#B39800', 800: '#806D00',
          900: '#4D4100', 950: '#1A1600',
        },
        secondary: {
          500: '#003DA5', 600: '#003494', 700: '#002B7A',
        },
        foreground: {
          50: '#FFFFFF', 100: '#F5F5F5', 200: '#E5E5E5',
          300: '#D4D4D4', 400: '#A3A3A3', 500: '#737373',
          600: '#525252', 700: '#404040', 800: '#262626',
          900: '#171717', 950: '#0A0A0A',
        },
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'cursive'],
        body: ['Inter', 'sans-serif'],
        mono: ['"Roboto Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}