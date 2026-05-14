/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        luxury: {
          black: "#050505",
          charcoal: "#0b0b0d",
          graphite: "#111114",
          ash: "#1a1a1f",
          ivory: "#f6efe3",
          muted: "#b8ac9a",
          gold: "#d8b56d",
          goldSoft: "#f0d9a2",
          amber: "#9b6a2f",
          wine: "#3b0f18",
          emerald: "#0d2a20",
          blue: "#071526",
        },
      },
      fontFamily: {
        display: ["Playfair Display", "serif"],
        body: ["Inter", "sans-serif"],
      },
      boxShadow: {
        luxury: "0 30px 80px rgba(0,0,0,0.55)",
        gold: "0 20px 70px rgba(216,181,109,0.18)",
      },
      backgroundImage: {
        "radial-gold":
          "radial-gradient(circle at center, rgba(216,181,109,0.25), transparent 45%)",
        "hero-dark":
          "radial-gradient(circle at 75% 45%, rgba(216,181,109,0.20), transparent 28%), linear-gradient(135deg, #050505 0%, #0b0b0d 48%, #17110a 100%)",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        slowSpin: "slowSpin 18s linear infinite",
        mist: "mist 12s ease-in-out infinite alternate",
        shine: "shine 4s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-18px)" },
        },
        slowSpin: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        mist: {
          "0%": { transform: "translate3d(-20px, 10px, 0) scale(1)" },
          "100%": { transform: "translate3d(30px, -10px, 0) scale(1.08)" },
        },
        shine: {
          "0%": { transform: "translateX(-120%)" },
          "100%": { transform: "translateX(120%)" },
        },
      },
    },
  },
  plugins: [],
};