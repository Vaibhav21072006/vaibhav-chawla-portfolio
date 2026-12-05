/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        base: "#0A0A0B",
        ink: "#EDEDED",
        muted: "#8A8F98",
        accent: "#5B8CFF",
        cardSurface: "#0E1015",
        mutedSoft: "#9AA0AA",
      },
      fontFamily: {
        display: ['"Inter Tight"', "Inter", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      borderRadius: {
        card: "20px",
        inner: "12px",
        tag: "999px",
      },
      boxShadow: {
        media: "0 16px 36px -16px rgba(0, 0, 0, 0.65)",
      },
    },
  },
  plugins: [],
};
