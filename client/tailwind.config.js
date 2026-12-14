/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        peach: {
          light: "#FFF2E7",
          DEFAULT: "#FFDAB9", // Peach Puff
          dark: "#E8B896",
        },
        cinnabar: {
          light: "#F3645E",
          DEFAULT: "#EF3E36", // Cinnabar
          dark: "#D42A22",
        },
        warm: {
          white: "#FDFBF7",
          cream: "#FAF5EE",
          sand: "#F4EDE2",
        },
      },
      fontFamily: {
        serif: ["Playfair Display", "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
