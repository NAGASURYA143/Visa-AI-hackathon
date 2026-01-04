/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        'visa-blue': '#1A1F71',
        'visa-gold': '#F7B600',
        'visa-light': '#E8F4F8',
      },
    },
  },
  plugins: [],
}

