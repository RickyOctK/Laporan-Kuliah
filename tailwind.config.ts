import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        pk: {
          red: { light: "#F0A0A0", DEFAULT: "#E87474", dark: "#D45A5A" },
          gold: { light: "#F8E0A0", DEFAULT: "#F0C860", dark: "#D4A830" },
          green: { light: "#A8D4A8", DEFAULT: "#7CB87C", dark: "#5D9B5D" },
          cream: { DEFAULT: "#FAF7F2", dark: "#F0EBE0" },
        },
        surface: {
          light: "#FFFDF8",
          hover: "#FFF8EF",
          dark: "#2A2520",
          "dark-hover": "#332E28",
        },
        bg: {
          light: "#F5F0E8",
          dark: "#1E1B18",
        },
        text: {
          primary: "#4A4035",
          secondary: "#6B6055",
          muted: "#9B8E7E",
          "dark-primary": "#E8DFD0",
          "dark-secondary": "#B8A898",
          "dark-muted": "#7A6E60",
        },
        border: {
          light: "#E8DFD0",
          "light-alt": "#F0EBE0",
          dark: "#3A3530",
        },
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        body: ["var(--font-nunito)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      borderRadius: {
        sm: "12px",
        md: "20px",
        lg: "30px",
        xl: "40px",
      },
      boxShadow: {
        "clay-sm":
          "3px 3px 6px rgba(180, 170, 155, 0.25), -2px -2px 4px rgba(255, 252, 245, 0.8)",
        "clay-md":
          "6px 6px 14px rgba(180, 170, 155, 0.3), -4px -4px 8px rgba(255, 252, 245, 0.8)",
        "clay-lg":
          "10px 10px 24px rgba(180, 170, 155, 0.35), -6px -6px 12px rgba(255, 252, 245, 0.9)",
        "clay-inner":
          "inset 4px 4px 8px rgba(180, 170, 155, 0.12), inset -2px -2px 4px rgba(255, 252, 245, 0.5)",
        "clay-pressed":
          "inset 6px 6px 12px rgba(180, 170, 155, 0.2), inset -3px -3px 6px rgba(255, 252, 245, 0.4)",
        "clay-red":
          "6px 6px 14px rgba(232, 116, 116, 0.3), -4px -4px 8px rgba(255, 252, 245, 0.9)",
        "clay-gold":
          "6px 6px 14px rgba(240, 200, 96, 0.3), -4px -4px 8px rgba(255, 252, 245, 0.9)",
        "clay-green":
          "6px 6px 14px rgba(124, 184, 124, 0.3), -4px -4px 8px rgba(255, 252, 245, 0.9)",
        "clay-sm-dark":
          "3px 3px 6px rgba(0, 0, 0, 0.4), -1px -1px 3px rgba(255, 252, 245, 0.03)",
        "clay-md-dark":
          "6px 6px 14px rgba(0, 0, 0, 0.5), -2px -2px 6px rgba(255, 252, 245, 0.04)",
        "clay-lg-dark":
          "10px 10px 24px rgba(0, 0, 0, 0.55), -3px -3px 8px rgba(255, 252, 245, 0.05)",
        "clay-inner-dark":
          "inset 4px 4px 8px rgba(0, 0, 0, 0.3), inset -1px -1px 3px rgba(255, 252, 245, 0.03)",
      },
      maxWidth: { container: "1100px" },
    },
  },
  plugins: [],
};
export default config;
