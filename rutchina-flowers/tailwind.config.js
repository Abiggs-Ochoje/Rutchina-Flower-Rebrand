/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          red: "#C91C2B",
          yellow: "#F6C515",
          black: "#101010",
          cream: "#FFF9E8"
        }
      },
      fontFamily: {
        display: ["Playfair Display", "serif"],
        sans: ["Inter", "sans-serif"]
      },
      boxShadow: {
        soft: "0 20px 60px rgba(16,16,16,.10)"
      }
    }
  },
  plugins: []
};