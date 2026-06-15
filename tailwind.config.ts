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
          50: "#EFF6FF",
          100: "#DBEAFE",
          200: "#BFDBFE",
          500: "#0176D3",
          600: "#0165B5",
          700: "#014486",
          800: "#013568",
        },
        ai: {
          50:  "#EDF4FF",  // Salesforce brand-base-95 — Agentforce light bg
          100: "#F0E6FD",  // very light lavender
          200: "#E7A0F8",  // Agentforce pink-lavender (gradient start)
          300: "#C98AEE",  // Agentforce light violet
          400: "#B57FD8",  // Agentforce mid purple (gradient mid)
          500: "#7446E7",  // Agentforce Einstein blue (gradient end / primary)
          600: "#5C35C4",  // darker Einstein blue
          700: "#4626A8",  // deepest
        },
        surface: {
          DEFAULT: "#F3F3F3",
          card: "#FFFFFF",
          dark: "#0F0F1A",
          "dark-card": "#1A1A2E",
          "dark-border": "#2D2D4E",
        },
        score: {
          high: "#2E844A",
          "high-bg": "#E8F5E9",
          mid: "#FE9339",
          "mid-bg": "#FFF3E0",
          low: "#C23934",
          "low-bg": "#FFEBEE",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 3px 0 rgba(0,0,0,0.08), 0 1px 2px -1px rgba(0,0,0,0.08)",
        "card-hover": "0 4px 12px 0 rgba(0,0,0,0.12), 0 2px 4px -1px rgba(0,0,0,0.08)",
        ai: "0 0 20px rgba(116, 70, 231, 0.3)",
        "ai-strong": "0 0 30px rgba(116, 70, 231, 0.5)",
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        scan: "scan 2s linear forwards",
        "count-up": "countUp 1s ease-out forwards",
      },
      keyframes: {
        scan: {
          "0%": { transform: "translateY(0%)" },
          "100%": { transform: "translateY(100%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
