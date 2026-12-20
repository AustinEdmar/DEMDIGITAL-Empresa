import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { navy: "#05154a", blue: "#1f5cff", deep: "#0a2fc4", sky: "#9cc0ff", ice: "#eaf1ff", paper: "#f4f8ff", muted: "#5d6c93" },
      fontFamily: { sans: ["'Inter Tight'", "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
};
export default config;
