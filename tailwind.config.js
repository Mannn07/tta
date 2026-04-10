/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: "#0019ff",
        dark: "#020b40",
        accent: "#d8ff3f",
        light: "#f8fafc",
      },
      fontFamily: {
        archivo: ['"Archivo Black"', "sans-serif"],
      },
      boxShadow: {
        cta: "0 20px 50px rgba(0, 25, 255, 0.35)",
        card: "0 8px 32px rgba(0, 0, 0, 0.12)",
        glow: "0 0 40px rgba(216, 255, 63, 0.3)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(40px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(216, 255, 63, 0.4)" },
          "50%": { boxShadow: "0 0 40px rgba(216, 255, 63, 0.8)" },
        },
      },
      animation: {
        marquee: "marquee 18s linear infinite",
        fadeIn: "fadeIn 0.6s ease-out forwards",
        slideUp: "slideUp 0.8s ease-out forwards",
        float: "float 3s ease-in-out infinite",
        pulseGlow: "pulseGlow 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
