/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#1a1714",
        gold: {
          50: "#fbf7ef",
          100: "#f5ead2",
          200: "#ecd5a3",
          300: "#e0ba6e",
          400: "#d4a14a",
          500: "#c4862f",
          600: "#a96a24",
          700: "#875020",
        }
      },
      fontFamily: {
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "Helvetica Neue", "Arial", "sans-serif"],
        display: ["Fraunces", "Georgia", "serif"],
      },
      boxShadow: {
        luxe: "0 10px 40px -10px rgba(26,23,20,0.06), 0 1px 3px rgba(26,23,20,0.02)",
      }
    },
  },
  plugins: [],
}
