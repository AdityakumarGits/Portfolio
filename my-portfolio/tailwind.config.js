/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      // Named tokens keep Tailwind classes expressive without hard-coding hex values in JSX.
      colors: {
        night: {
          950: "#020617",
          900: "#070A12",
          800: "#0B1120",
        },
        electric: {
          cyan: "#22D3EE",
          violet: "#A855F7",
          emerald: "#34D399",
        },
      },
      boxShadow: {
        glow: "0 0 36px rgba(34, 211, 238, 0.22)",
        "glow-violet": "0 0 42px rgba(168, 85, 247, 0.26)",
        "glow-strong": "0 0 46px rgba(34, 211, 238, 0.34), 0 0 88px rgba(168, 85, 247, 0.18)",
        "glow-emerald": "0 0 42px rgba(52, 211, 153, 0.24)",
        "inner-neon": "inset 0 1px 0 rgba(255, 255, 255, 0.08), inset 0 0 24px rgba(34, 211, 238, 0.05)",
      },
      // Layered radial gradients create the cyberpunk mesh atmosphere behind the app.
      backgroundImage: {
        "radial-cyber":
          "radial-gradient(circle at 20% 20%, rgba(168, 85, 247, 0.2), transparent 28%), radial-gradient(circle at 80% 10%, rgba(34, 211, 238, 0.16), transparent 26%), radial-gradient(circle at 50% 80%, rgba(52, 211, 153, 0.12), transparent 32%)",
        "accent-gradient":
          "linear-gradient(135deg, #A855F7 0%, #22D3EE 52%, #34D399 100%)",
      },
      // Used by gradient text, ambient glows, and small live-status accents.
      animation: {
        "gradient-shift": "gradientShift 12s ease infinite",
        "soft-pulse": "softPulse 4s ease-in-out infinite",
        "border-scan": "borderScan 4s linear infinite",
      },
      keyframes: {
        gradientShift: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        softPulse: {
          "0%, 100%": { opacity: "0.55", transform: "scale(1)" },
          "50%": { opacity: "0.9", transform: "scale(1.04)" },
        },
        borderScan: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
      },
    },
  },
  plugins: [],
};
