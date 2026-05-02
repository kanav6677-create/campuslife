import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "rgb(var(--bg) / <alpha-value>)",
        text: "rgb(var(--text) / <alpha-value>)"
      },
      boxShadow: {
        glass: "0 8px 32px rgba(31, 38, 135, 0.2)"
      }
    }
  },
  plugins: []
};

export default config;
