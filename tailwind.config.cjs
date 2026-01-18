/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.html"],
  theme: {
    extend: {
      colors: {
        bg: "#0b0b07",
        surface: "#181812",
        primary: "#d62828",
        secondary: "#003049",
        accent: "#ffb703",
      },
      borderRadius: { xl: "1rem" },

      fontFamily: {
        sans: [
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          '"Segoe UI"',
          "sans-serif",
        ],
      },

      maxWidth: {
        prose: "65ch",
      },

      boxShadow: {
        soft: "0 10px 30px rgba(0,0,0,.25)",
      },

      lineHeight: {
        relaxed: "1.75",
      },
    },
  },
  plugins: [],
};
