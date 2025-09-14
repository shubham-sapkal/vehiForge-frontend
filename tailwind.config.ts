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
        // corporate: {
        //   primary: "#004080",   // Deep blue
        //   secondary: "#0073e6", // Lighter blue
        //   accent: "#00b8d9",    // Cyan accent
        //   neutral: "#f5f7fa",   // Light neutral background
        // },
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"], // Clean corporate typography
      },
      borderRadius: {
        xl: "1rem",
      },
      boxShadow: {
        corporate: "0 4px 10px rgba(0, 64, 128, 0.2)",
      },
    },
  },
  plugins: [],
};

export default config;
