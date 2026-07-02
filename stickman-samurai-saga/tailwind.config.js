/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#000000",
        foreground: "#FFFFFF",
        primary: "#EB0028", // Bugatti Red / Samurai Blood
        secondary: "#1A1A1A",
        muted: "#0A0A0A",
      },
      fontFamily: {
        display: ["Inter", "sans-serif"], // We will style it to look monumental
        body: ["Inter", "sans-serif"],
      },
      letterSpacing: {
        monumental: "-0.04em",
      },
      backgroundImage: {
        "vignette": "radial-gradient(circle, transparent 20%, black 100%)",
      }
    },
  },
  plugins: [],
}
