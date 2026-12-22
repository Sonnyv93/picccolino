import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // green-gold accents on a deep green-tinted base
        ink: "#0d120b", // near-black green base
        surface: "#151d12",
        cream: "#ece5d8",
        stone: "#b0ac95",
        brass: "#b3a75f", // green-gold accent
        brassDim: "#7a713d",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
