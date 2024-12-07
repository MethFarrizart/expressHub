/** @type {import('tailwindcss').Config} */

import { colors } from "consola/utils";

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
        primary_color: "#00826c",
        secondary_color: "#006838",
        grey: "#959da3",
        red: "#fd5a0d",
        teritary: "#55833d",
        grenn_light: "#8cc342",
        background_grey: "#f1f1f1",
        hover_background: "#0d6252",
        bootstrap_primary_color: "#007bff",
        black: "black",
        text_color: "white",
        background: "white",
      },

      // apply whole page use with Hanuman font
      fontFamily: {
        custom: ["Hanuman", "sans-serif", "Roboto"], // Add your custom font family
      },

      // apply for text-
      fontSize: {
        base: "15px", // Default font size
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
      screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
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

      transitionProperty: {
        height: "height",
        spacing: "margin, padding",
      },
    },
  },
  plugins: [
    plugin(function ({ addComponents, theme }) {
      addComponents({
        ".main-content": {
          position: "relative",
          width: "calc(100% - 340px)",
          left: "340px",
        },

        ".sidebar": {
          backgroundColor: theme("colors.primary_color"),
          width: "340px",
          position: "fixed",
          left: 0,
          top: 0,
          height: "100%",
          transition: "all 0.3s ease",
          ".main-content": {
            left: 0,
            width: "calc(100% - 0px)",
          },
        },

        ".header": {
          position: "fixed !important",
          top: 0,
          backgroundColor: theme("colors.background"),
          zIndex: 3,
          marginLeft: "340px",
          width: "100%",
        },

        ".active": {
          transform: "translate(0, 10px)",
        },

        ".langBtn": {
          borderRadius: "40px",
          border: "1px solid grey",
          textDecoration: "none !important",
          cursor: "pointer",
        },

        ".main-btn": {
          borderRadius: "25px",
          fontSize: "15px",
          backgroundColor: theme("colors.primary_color"),
          boxShadow: "none",
          border: "none",
          color: theme("colors.text_color"),
        },

        ".main-dropdown": {
          borderRadius: "50px",
          backgroundColor: theme("colors.primary_color"),
          border: "none",
          color: theme("colors.text_color"),
          boxShadow: "none",
          padding: 10,
        },

        // ".pagination": {
        //   display: "flex",
        //   justifyContent: "center" /* Align pagination links in the center */,
        //   alignItems: "center",
        //   listStyle: "none" /* Remove default list styles */,
        //   padding: "0 15px" /* Remove default padding */,
        // },
      });
    }),
  ],
};
