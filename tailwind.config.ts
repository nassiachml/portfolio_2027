import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#080B13",
        deep: "#0D1421",
        surface: "#111827",
        cyan: "#22D3EE",
        ice: "#67E8F9",
        abyss: "#164E63",
        snow: "#F8FAFC",
        mist: "#94A3B8",
        line: "#263449",
      },
      fontFamily: {
        display: ["var(--font-sora)", "system-ui", "sans-serif"],
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
      },
      maxWidth: { shell: "82.5rem" },
      transitionTimingFunction: { out: "cubic-bezier(0.22, 1, 0.36, 1)" },
    },
  },
  plugins: [],
};
export default config;
