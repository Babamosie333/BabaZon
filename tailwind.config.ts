// tailwind.config.ts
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
        amazon_blue: "#232F3E",
        "amazon_blue-light": "#37475A",
        "amazon_blue-dark": "#131921",
        amazon_yellow: "#FF9900",
        amazon_light: "#F7F7F7",
      },
    },
  },
  plugins: [],
};
export default config;
