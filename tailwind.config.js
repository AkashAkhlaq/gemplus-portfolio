/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        'gemplus-blue': '#003366', // Navy Blue from site
        'gemplus-gold': '#C5A059', // Accent color
      }
    },
  },
  plugins: [],
}