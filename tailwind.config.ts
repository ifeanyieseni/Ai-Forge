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
        primary: {
          DEFAULT: "#b861ff",
          foreground: "#ffffff",
        },
        secondary: {
          DEFAULT: "#5238ad",
          foreground: "#ffffff",
        },
      },
    },
  },
  plugins: [],
};
export default config;

