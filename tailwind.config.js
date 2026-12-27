/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#09090B",
        surface: "#111114",
        surfaceHover: "#16161A",
        ink: "#F4F4F5",
        muted: "#A1A1AA",
        lime: {
          accent: "#C6F135",
          dark: "#a9d124",
        },
      },
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", "Inter", "system-ui", "sans-serif"],
        body: ["Inter", "'Plus Jakarta Sans'", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "editorial-grid":
          "linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)",
      },
      backgroundSize: {
        "editorial-grid": "56px 56px",
      },
    },
  },
  plugins: [],
};
