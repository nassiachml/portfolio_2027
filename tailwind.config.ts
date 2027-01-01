import type { Config } from "tailwindcss";

/** Les valeurs sont des variables CSS définies dans app/globals.css. */
const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  content: ["./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./data/**/*.ts"],
  theme: {
    colors: {
      transparent: "transparent",
      current: "currentColor",
      // Palette
      bordeaux: { DEFAULT: token("bordeaux"), mid: token("bordeaux-mid"), old: token("bordeaux-old") },
      foret: token("foret"),
      kaki: token("kaki"),
      ivoire: token("ivoire"),
      blanc: token("blanc"),
      noir: token("noir"),
      // Rôles, qui changent selon le ton de la section
      bg: token("bg"),
      fg: token("fg"),
      title: token("title"),
      echo: token("echo"),
      muted: token("muted"),
      line: token("line"),
    },
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
      },
      maxWidth: { shell: "96rem" },
      transitionTimingFunction: { out: "cubic-bezier(0.19, 1, 0.22, 1)" },
    },
  },
  plugins: [],
};
export default config;
