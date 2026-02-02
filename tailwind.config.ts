import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        solana: "#00FFA3",
        "solana-muted": "#00cc82",
      },
    },
  },
  plugins: [],
};
export default config;
