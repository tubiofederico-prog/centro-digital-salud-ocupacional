import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef4ff",
          100: "#dbe6ff",
          200: "#bdd0ff",
          300: "#90b1ff",
          400: "#5b86fb",
          500: "#3563ef",
          600: "#1f47d6",
          700: "#1c39ad",
          800: "#1d3389",
          900: "#1d306d",
          950: "#151f43",
        },
        cyanx: {
          400: "#22d3ee",
          500: "#06b6d4",
          600: "#0891b2",
        },
        violetx: {
          400: "#a78bfa",
          500: "#8b5cf6",
          600: "#7c3aed",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(16,24,40,0.04), 0 4px 16px rgba(16,24,40,0.06)",
        soft: "0 1px 3px rgba(16,24,40,0.06), 0 12px 32px rgba(16,24,40,0.08)",
      },
      borderRadius: {
        xl: "0.9rem",
        "2xl": "1.25rem",
      },
    },
  },
  plugins: [],
};

export default config;
