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
        "colonial-yellow": "#F5D16F",
        "santorini-blue": "#3E5F8A",
        "olive-green": "#A5C299",
        "off-white": "#F8F8F8",
        "dark-blue": "#001f3f",
        "colombia-blue": "#002F6C",
        "colombia-yellow": "#FFB81C",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};
export default config;
