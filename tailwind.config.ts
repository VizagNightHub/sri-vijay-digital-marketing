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
        royal: {
          50: "#EEF4FF",
          100: "#D9E6FF",
          500: "#0052CC",
          600: "#003B95",
          700: "#002B6E",
          800: "#001F52",
        },
        growth: {
          400: "#FF9F1C",
          500: "#F5820D",
          600: "#D96B00",
        },
      },
    },
  },
  plugins: [],
};

export default config;
