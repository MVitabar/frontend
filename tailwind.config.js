/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          100: '#f7f5e9',
          200: '#e8e0b5',
          300: '#d9cb82',
          400: '#c9b64e',
          500: '#c1a631', // Main gold color
          600: '#ae9525',
          700: '#9b8419',
          800: '#87720c',
          900: '#746100',
        },
      },
    },
  },
  plugins: [],
}
