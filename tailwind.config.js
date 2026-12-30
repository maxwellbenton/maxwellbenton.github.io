/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      // Line and added are the blue and green used in the project sketches.
      colors: {
        ink: "#1b1b1f",
        quiet: "#5a5d66",
        line: "#2563b8",
        added: "#2f8132",
      },
      fontFamily: {
        sans: ['"Schibsted Grotesk Variable"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
