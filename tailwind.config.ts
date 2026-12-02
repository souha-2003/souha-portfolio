import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#fbf9fe",
          100: "#f5f0fc",
          200: "#ebe0fa",
          300: "#dcc6f5",
          400: "#c49eed",
          500: "#a874e2",
          600: "#8f52d3",
          700: "#793ec0",
          800: "#6534a1",
          900: "#542c83",
          950: "#36165c",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        heading: ["var(--font-outfit)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
