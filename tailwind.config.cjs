/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,css}"],
  theme: {
    extend: {
      colors: {
        app: "#f7f8fb",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      maxWidth: {
        dashboard: "1110px",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(15, 23, 42, 0.03)",
      },
    },
  },
  plugins: [],
};
