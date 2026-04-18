/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./lib/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        rise: {
          950: "#07080b",
          900: "#0d0f14",
          800: "#141821",
          700: "#1f2530",
          500: "#ff6a2b",
          400: "#ff8f4d",
          300: "#ffb06f",
          glow: "#ff5a24"
        }
      },
      boxShadow: {
        glow: "0 20px 80px rgba(255, 90, 36, 0.22)",
        panel: "0 20px 80px rgba(0, 0, 0, 0.35)"
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem"
      }
    }
  },
  plugins: []
};
