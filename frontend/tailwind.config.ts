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
        bg: {
          DEFAULT: "#0B0E17",
          panel: "#11151F",
          card: "#161B27",
          raised: "#1B2130",
        },
        line: "#262C3D",
        ink: {
          DEFAULT: "#F1F2F6",
          soft: "#A6ACC2",
          faint: "#6B7187",
        },
        violet: {
          DEFAULT: "#8B5CF6",
          dim: "#6D40D9",
          soft: "#231A3E",
        },
        cyan: {
          DEFAULT: "#38BDF8",
          soft: "#142536",
        },
        ok: { DEFAULT: "#34D399", soft: "#102B22" },
        warn: { DEFAULT: "#FBBF24", soft: "#2E2410" },
        bad: { DEFAULT: "#FB7185", soft: "#2E1620" },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        sans: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
