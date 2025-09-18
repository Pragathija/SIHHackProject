/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{jsx,js}"
  ],
  theme: {
    extend: {
      colors: {
        aqua: {
          50: "#e8fbfb",
          100: "#dff7f8",
          200: "#bff0f2",
          300: "#9fe9ec",
          400: "#5fe0e4",
          500: "#26c6da",
          600: "#00bcd4",
          700: "#0097a7",
          800: "#00797a",
          900: "#00564f"
        }
      },
      container: {
        center: true,
        padding: "1rem",
      },
      borderRadius: {
        "2xl": "1rem"
      }
    }
  },
  plugins: []
}
