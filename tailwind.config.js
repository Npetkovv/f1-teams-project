/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // <--- ТОЗИ РЕД Е НАЙ-ВАЖЕН!
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}

