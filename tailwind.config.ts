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
        gold: {
          DEFAULT: "#D4AF37", // Luxury Gold
          light: "#F4C430",
          dark: "#AA8C2C",
        },
        background: "#000000",
        accent: "#111111",
      },
      fontFamily: {
        sans: ['var(--font-inter)'],
        serif: ['var(--font-playfair)'], // Luxury Headers ke liye
      },
    },
  },
  plugins: [],
};
export default config;