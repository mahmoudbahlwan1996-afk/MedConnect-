import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f2f7ff",
          100: "#e6efff",
          200: "#cddfff",
          300: "#a4c4ff",
          400: "#7ba8ff",
          500: "#4f8aff",
          600: "#2f6cf4",
          700: "#2456c0",
          800: "#1f4694",
          900: "#1d3a74"
        }
      }
    }
  },
  plugins: []
};

export default config;
