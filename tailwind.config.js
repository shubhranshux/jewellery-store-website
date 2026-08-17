/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter"', 'sans-serif'],
        serif: ['"Canela"', '"Playfair Display"', 'Georgia', 'serif'],
      },
      colors: {
        background: '#F8F4EC',
        'primary-text': '#1E1A17',
        'secondary-text': '#6D645B',
        'gold-accent': '#C7A246',
        'gold-light': '#E6D2A0',
        'cta-button': '#0F6665',
        'cta-hover': '#0B5352',
        border: 'rgba(199,162,70,.18)',
        'section-divider': '#EADFCB',
      }
    },
  },
  plugins: [],
}
