import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#17202a",
        slateLine: "#ddd8cf",
        signal: "#3d8ca7",
        ember: "#b45309",
        gold: "#a99768",
        cloud: "#f8f7f3",
        panel: "#ffffff",
        paper: "#fbfaf7"
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "ui-serif", "Georgia", "serif"]
      }
    }
  },
  plugins: []
};

export default config;
