/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      fontFamily: {
        sans: ['"IBM Plex Sans"', "ui-sans-serif", "system-ui"],
        display: ['"Fraunces"', "ui-serif", "Georgia"],
      },
      colors: {
        ink: {
          50: "#f7f7f8",
          100: "#ececee",
          200: "#d6d6dc",
          300: "#b7b7c2",
          400: "#8f90a0",
          500: "#6b6d7f",
          600: "#4d4f61",
          700: "#37394a",
          800: "#242636",
          900: "#171827",
          950: "#0c0d16",
        },
        lagoon: {
          50: "#effdfc",
          100: "#d7faf6",
          200: "#aef1ea",
          300: "#7fe5dc",
          400: "#2fcbbf",
          500: "#0aaea3",
          600: "#078a83",
          700: "#0a6e6a",
          800: "#0b5856",
          900: "#0c4948",
          950: "#052a2a",
        },
      },
      boxShadow: {
        soft: "0 18px 50px -26px rgba(0,0,0,.55)",
      },
    },
  },
  plugins: [],
};
