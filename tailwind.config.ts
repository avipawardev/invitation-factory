import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        marathi: {
          saffron: "#FF9933",
          white: "#FFFFFF",
          green: "#138808",
          blue: "#000080",
          gold: "#D4AF37",
          cream: "#FDF5E6",
          deepred: "#8B0000",
          maroon: "#800000",
        },
      },
      fontFamily: {
        devanagari: ["'Noto Sans Devanagari'", "sans-serif"],
        tirodevanagari: ["'Tiro Devanagari Marathi'", "serif"],
        mukta: ["'Mukta'", "sans-serif"],
        khand: ["'Khand'", "sans-serif"],
        yatra: ["'Yatra One'", "display"],
        modak: ["'Modak'", "display"],
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-in-out",
        "slide-up": "slideUp 0.5s ease-out",
        "ken-burns": "kenBurns 10s ease-in-out infinite",
        "float": "float 6s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        kenBurns: {
          "0%": { transform: "scale(1) translate(0, 0)" },
          "50%": { transform: "scale(1.1) translate(-10px, -10px)" },
          "100%": { transform: "scale(1) translate(0, 0)" },
        },
        float: {
          "0%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
          "100%": { transform: "translateY(0px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;