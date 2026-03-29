import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  darkMode: ["class"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eefbf3",
          100: "#d7f6e3",
          200: "#b1edc9",
          300: "#82dfaa",
          400: "#4dcc82",
          500: "#24b466",
          600: "#159151",
          700: "#127443",
          800: "#125c38",
          900: "#114b31"
        }
      },
      boxShadow: {
        soft: "0 10px 35px rgba(17, 75, 49, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
