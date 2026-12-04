import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx,mdx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        blackout: "#0D0B0A",
        gallery: "#F3EEE7",
        ember: "#9C3B2E",
        // Same family as ember, lightened until it clears WCAG AA
        // (4.55:1 on Blackout, verified) — ember itself is 2.88:1 and
        // fails, which is fine for a border or a background tint but
        // not for anything that has to actually be read, like an
        // error message or a focus ring.
        "ember-text": "#C85643",
        "wall-label": "#8C877E",
        hairline: "#2A2724",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        sans: ["var(--font-instrument-sans)", "sans-serif"],
        mono: ["var(--font-plex-mono)", "monospace"],
      },
      // IMPORTANT: do not add numeric keys here that collide with
      // Tailwind's default spacing scale (1–96). `extend` performs a
      // per-key merge, so a same-numbered key completely replaces the
      // default rather than adding to it — e.g. defining "8" here
      // previously overrode Tailwind's real 8 (2rem/32px) with a
      // literal 8px, silently shrinking every p-8/gap-8 on the site
      // to a quarter of its intended size. Default scale already
      // covers 0–96 (24rem/384px) correctly; only add keys ABOVE
      // that, which is what 128/192 are for below.
      spacing: {
        "128": "32rem",
        "192": "48rem",
      },
      // Harmonic timing scale from the Milestone 3 motion spec —
      // each duration is a multiple of the base 0.3s unit.
      transitionDuration: {
        "300": "300ms",
        "600": "600ms",
        "1200": "1200ms",
        "2400": "2400ms",
      },
      keyframes: {
        reveal: {
          from: {
            opacity: "0.86",
            filter: "blur(1px)",
            transform: "translateY(4px)",
          },
          to: {
            opacity: "1",
            filter: "blur(0px)",
            transform: "translateY(0)",
          },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "0.6" },
        },
      },
      animation: {
        reveal: "reveal 1200ms cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "fade-in": "fade-in 600ms ease forwards",
      },
    },
  },
  plugins: [],
};

export default config;
