import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        void:    "#04060c",
        carbon:  "#080c16",
        steel:   "#0e1422",
        wire:    "#172033",
        line:    "#212c44",
        ash:     "#c2c9d8",
        bone:    "#e9ecf4",
        // Info-token blue
        info: {
          50:  "#dff0ff",
          100: "#a8d4ff",
          200: "#6cb3ff",
          300: "#3593ff",
          400: "#1276e8",
          500: "#085db8",
        },
        // Value-token emerald
        value: {
          50:  "#d5fbe8",
          100: "#94f0c4",
          200: "#4ddf9a",
          300: "#1fc977",
          400: "#0aab5d",
          500: "#078646",
        },
        // Neural violet
        violet: {
          50:  "#ece6ff",
          100: "#c4b3ff",
          200: "#9b80ff",
          300: "#7a56ff",
          400: "#5e36ed",
          500: "#4524b8",
        },
        amber: { 400: "#ffb13b" },
        red:   { 400: "#ff4d6a", 500: "#e0142c" },
      },
      fontFamily: {
        display: ["var(--font-display)", "Spectral", "serif"],
        body:    ["var(--font-body)",    "Inter", "system-ui", "sans-serif"],
        mono:    ["var(--font-mono)",    "JetBrains Mono", "monospace"],
        han:     ["var(--font-han)",     "Noto Serif SC", "Songti SC", "serif"],
      },
      letterSpacing: {
        widerer:   "0.18em",
        widestest: "0.32em",
      },
    },
  },
  plugins: [],
};
export default config;
