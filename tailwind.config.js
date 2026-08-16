/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#b98c4b',
          dark: '#6B3E26',
          light: '#d4a963',
        },
        forest: {
          DEFAULT: '#14322d',
          dark: '#0f2621',
          deep: '#134939',
        },
        earth: '#6B3E26',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['"Poppins"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 20px -6px rgba(20, 50, 45, 0.18)',
        'card-hover': '0 16px 40px -12px rgba(20, 50, 45, 0.35)',
      },
    },
  },
  plugins: [],
}
