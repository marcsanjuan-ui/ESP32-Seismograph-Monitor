import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  "#eeedfe",
          100: "#cecbf6",
          400: "#7f77dd",
          600: "#534ab7",
          800: "#3c3489",
        },
      },
    },
  },
  plugins: [],
};
export default config;
