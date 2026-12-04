import type { Config } from "tailwindcss";

// Design tokens. Change a colour here and it changes everywhere.
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: "#2563EB", hover: "#1D4ED8" },
        bg: "#FAFAFC",
        surface: { DEFAULT: "#FFFFFF", alt: "#F1F5F9" },
        pale: "#E8EEFF",
        ink: { DEFAULT: "#0F172A", muted: "#64748B", soft: "#475569" },
        navy: "#1E293B",
        line: "#E2E8F0",
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans Variable"', "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
      },
      fontSize: {
        h1: ["clamp(2.25rem, 1.35rem + 3.4vw, 3.75rem)", { lineHeight: "1.08", letterSpacing: "-0.03em", fontWeight: "800" }],
        h2: ["clamp(1.65rem, 1.25rem + 1.5vw, 2.5rem)", { lineHeight: "1.15", letterSpacing: "-0.025em", fontWeight: "800" }],
        h3: ["clamp(1.3rem, 1.15rem + 0.6vw, 1.75rem)", { lineHeight: "1.22", letterSpacing: "-0.02em", fontWeight: "750" }],
        lead: ["clamp(1.025rem, 0.98rem + 0.2vw, 1.175rem)", { lineHeight: "1.65" }],
      },
      maxWidth: { page: "76rem" },
      borderRadius: { card: "1.25rem" },
      boxShadow: {
        card: "0 1px 2px rgb(15 23 42 / 0.04), 0 8px 28px -14px rgb(15 23 42 / 0.12)",
        lift: "0 2px 4px rgb(15 23 42 / 0.05), 0 20px 44px -18px rgb(37 99 235 / 0.28)",
        device: "0 30px 60px -28px rgb(15 23 42 / 0.45)",
      },
    },
  },
  plugins: [],
} satisfies Config;
