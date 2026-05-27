import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          purple: {
            DEFAULT: "#2D1B4E",
            dark: "#1A0F2E",
            light: "#4A2B7A",
            muted: "#3D2860",
          },
          gold: {
            DEFAULT: "#C9A84C",
            dark: "#A8872E",
            light: "#E8C96A",
            pale: "#F5EDD3",
          },
        },
        cream: "#FAF7F2",
        ink: "#1A1A2E",
      },
      fontFamily: {
        playfair: ["var(--font-playfair)", "Georgia", "serif"],
        inter: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "hero-gradient":
          "linear-gradient(160deg, #1A0F2E 0%, #2D1B4E 55%, #3D2060 100%)",
        "gold-gradient":
          "linear-gradient(135deg, #A8872E 0%, #C9A84C 60%, #E8C96A 100%)",
        "section-gradient":
          "linear-gradient(180deg, #FAF7F2 0%, #F5EDD3 100%)",
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "slide-up": "slideUp 0.5s ease-out forwards",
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
      },
    },
  },
  plugins: [],
};

export default config;
