/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./public/**/*.svg"
  ],
  theme: {
    extend: {
      colors: {
        'violet-600': '#6C5CE7', // Custom violet
        'pink-500': '#FF6EC7',   // Custom pink
      },
      backgroundImage: {
        'vp': 'linear-gradient(to right, #6C5CE7, #FF6EC7)',
      },
      fontFamily: {
        'custom': ['"Comic Sans MS"', 'cursive'],
      },
    },
  },
  plugins: []
};
