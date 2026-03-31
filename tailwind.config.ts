import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["Oswald", "sans-serif"],
        body: ["Crimson Text", "serif"],
        mono: ["IBM Plex Mono", "monospace"],
        hand: ["Caveat", "cursive"],
      },
      colors: {
        ink: "#0d0d0d",
        charcoal: "#1a1a1a",
        graphite: "#2d2d2d",
        steel: "#404040",
        mist: "#8a8a8a",
        fog: "#a8a8a8",
        smoke: "#c4c4c4",
        paper: "#e8e4dc",
        vellum: "#f0ece4",
        sepia: "#b8a88a",
        "sepia-dim": "#8a7b66",
      },
    },
  },
  plugins: [],
}

export default config
