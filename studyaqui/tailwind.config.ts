import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Plus Jakarta Sans", "sans-serif"],
        body: ["Nunito", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      colors: {
        brand: {
          DEFAULT: "#4F6EF7",
          light: "#7B93F9",
          dark: "#3652D4",
          50:  "#EEF1FF",
          100: "#DAE0FD",
          200: "#B8C4FB",
        },
        surface: {
          DEFAULT: "#F8F9FC",
          card:    "#FFFFFF",
          border:  "#E8ECF4",
          hover:   "#F1F4FF",
        },
        text: {
          primary:   "#1A1D2E",
          secondary: "#6B7280",
          muted:     "#9CA3AF",
        },
        success: { DEFAULT: "#22C55E", light: "#DCFCE7" },
        warning: { DEFAULT: "#F59E0B", light: "#FEF3C7" },
        error:   { DEFAULT: "#EF4444", light: "#FEE2E2" },
        info:    { DEFAULT: "#3B82F6", light: "#DBEAFE" },
      },
      borderRadius: {
        xl:  "16px",
        "2xl": "20px",
        "3xl": "24px",
      },
      boxShadow: {
        card:  "0 1px 4px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.04)",
        focus: "0 0 0 3px rgba(79,110,247,0.18)",
        btn:   "0 2px 8px rgba(79,110,247,0.28)",
      },
      keyframes: {
        "fade-up": {
          "0%":   { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "progress": {
          "0%":   { width: "0%" },
          "100%": { width: "100%" },
        },
        "slide-in": {
          "0%":   { opacity: "0", transform: "translateX(-8px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
      },
      animation: {
        "fade-up":  "fade-up 0.45s ease both",
        "fade-in":  "fade-in 0.3s ease both",
        "progress": "progress 2s ease-in-out forwards",
        "slide-in": "slide-in 0.3s ease both",
      },
    },
  },
  plugins: [],
};
export default config;
