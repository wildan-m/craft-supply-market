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
          50: "#fdf8f0",
          100: "#f9eddb",
          200: "#f2d7b5",
          300: "#e9bb86",
          400: "#df9954",
          500: "#d77f33",
          600: "#c96828",
          700: "#a75123",
          800: "#864222",
          900: "#6d381e",
          950: "#3a1b0e",
        },
      },
    },
  },
  plugins: [],
};

export default config;
