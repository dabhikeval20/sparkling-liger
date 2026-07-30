/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0A1628',
          mid: '#112240',
          dark: '#081220'
        },
        gold: {
          DEFAULT: '#C8971A',
          light: '#E8B84B',
          soft: 'rgba(200, 151, 26, 0.12)',
          border: 'rgba(200, 151, 26, 0.18)'
        },
        silver: '#8A9BB0',
        'off-white': '#F7F6F3'
      },
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      animation: {
        'marquee': 'marquee 22s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        }
      }
    },
  },
  plugins: [],
}
