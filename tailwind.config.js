/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
    "./error.vue",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#00826c", // Custom color for primary
        secondary: "#F59E0B", // Custom color for secondary
      },

      fontFamily: {
        custom: ["Hanuman", "sans-serif", "Roboto"], // Add your custom font family
      },
    },
  },
  plugins: [],
};
