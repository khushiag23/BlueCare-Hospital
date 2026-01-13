import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eff8ff",
          100: "#dbeefe",
          200: "#bfe0fe",
          300: "#93cdfd",
          400: "#60b3fa",
          500: "#3b97f6",
          600: "#247ae9",
          700: "#1c62d1",
          800: "#1d53a9",
          900: "#1c4686",
        },
      },
      boxShadow: {
        card: "0 1px 2px rgba(2, 6, 23, 0.06), 0 6px 18px rgba(2, 6, 23, 0.06)",
      },
      fontFamily: {
        sans: [
          "var(--font-geist-sans)",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Arial",
          "sans-serif",
        ],
        mono: [
          "var(--font-geist-mono)",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Monaco",
          "Consolas",
          "Liberation Mono",
          "monospace",
        ],
      },
    },
  },
  plugins: [],
} satisfies Config;
