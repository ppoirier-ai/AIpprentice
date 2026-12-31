/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html", "./guides/*.html"],
  theme: {
    extend: {
      colors: {
        ink: "#0a0a0f",
        brand: "#00f0ff",
        violet: "#a855f7",
      },
    },
  },
  plugins: [],
};
