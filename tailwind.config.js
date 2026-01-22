/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "-apple-system", 
          "BlinkMacSystemFont", 
          "Segoe UI", 
          "Roboto", 
          "Helvetica", 
          "Arial", 
          "sans-serif"
        ],
      },
      colors: {
        // Apple-style greys
        "ios-gray": "#1c1c1e",
        "ios-blue": "#0A84FF",
        "ios-subtext": "#86868b",
      }
    },
  },
  plugins: [],
}