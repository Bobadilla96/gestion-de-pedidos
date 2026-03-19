/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      fontFamily: {
        body: ['Manrope', 'Trebuchet MS', 'sans-serif'],
        heading: ['Sora', 'Verdana', 'sans-serif']
      },
      boxShadow: {
        panel: '0 10px 28px -18px rgba(15, 23, 42, 0.32)'
      }
    }
  },
  plugins: []
};
