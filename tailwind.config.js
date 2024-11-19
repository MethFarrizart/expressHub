/** @type {import('tailwindcss').Config} */

const plugin = require("tailwindcss/plugin");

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
      /* apply for bg, text, border, gradients
        => bg-*, text-*, border-*
      */
      colors: {
        primary: "#00826c",
        secondary: "#F59E0B",
      },

      // apply whole page use with Hanuman font
      fontFamily: {
        custom: ["Hanuman", "sans-serif", "Roboto"], // Add your custom font family
      },

      /* apply for only width, height, margin and padding.  
        just like w-*, h-*, m-*, p-*
        Ex: w-2xl, h-2xl 
       */
      spacing: {
        xl: "4rem",
        sm: "4rem",
      },

      // apply for media queries responsive
      screen: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1536px",
      },

      borderRadius: {
        xl: "20px",
      },

      // apply for only opacity-*
      opacity: {
        xl: "0.5",
        lg: "0.8",
      },

      margin: {
        xl: "100px",
      },

      // apply for tracking-*
      letterSpacing: {
        tight: "0.5em",
      },
    },
  },
  plugins: [plugin(function ({ addComponents }) {})],
};
