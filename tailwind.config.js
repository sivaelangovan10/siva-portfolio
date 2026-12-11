/** Tailwind CSS v3 configuration (do not mix with Tailwind v4 syntax). */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: { 950: "#050a17", 900: "#081022", 800: "#0c1830", 700: "#122244" },
        electric: { 400: "#4f8cff", 500: "#2f6bff", 600: "#1f55e0" },
        glow: { 300: "#67e8f9", 400: "#22d3ee", 500: "#06b6d4" },
      },
      fontFamily: {
        display: ['"Sora Variable"', "system-ui", "sans-serif"],
        sans: ['"Manrope Variable"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(79,140,255,.35), 0 0 32px -8px rgba(34,211,238,.45)",
      },
    },
  },
  plugins: [],
};
