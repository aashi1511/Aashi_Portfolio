import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: { DEFAULT: "#F5F4EC", card: "#FCFCF7", deep: "#E8E9DC" },
        ink: { DEFAULT: "#14251F", soft: "#31453C", muted: "#66766E" },
        coral: { DEFAULT: "#6F9F78", soft: "#A8C9A7", deep: "#477253" },
        blush: { DEFAULT: "#D4BD72", soft: "#F2E9C7", deep: "#A58B3D" },
        peach: { DEFAULT: "#DFECDD", soft: "#EEF4E9" },
      },
      fontFamily: {
        display: ["var(--font-anton)", "Impact", "sans-serif"],
        sans: ["var(--font-archivo)", "system-ui", "sans-serif"],
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "spin-slow": {
          to: { transform: "rotate(360deg)" },
        },
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        "marquee-fast": "marquee 16s linear infinite",
        float: "float 6s ease-in-out infinite",
        "spin-slow": "spin-slow 14s linear infinite",
      },
      boxShadow: {
        brut: "0 14px 34px -24px rgba(20,37,31,0.38)",
        "brut-lg": "0 28px 70px -38px rgba(20,37,31,0.48)",
        soft: "0 24px 60px -28px rgba(20,37,31,0.34)",
      },
    },
  },
  plugins: [],
};

export default config;
