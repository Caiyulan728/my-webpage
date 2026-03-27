import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Sora", "Avenir Next", "PingFang SC", "Microsoft YaHei", "sans-serif"],
        body: ["Manrope", "PingFang SC", "Microsoft YaHei", "sans-serif"],
        accent: ["Cormorant Garamond", "Noto Serif SC", "serif"]
      },
      colors: {
        aurora: {
          bg: "#070B14",
          panel: "rgba(17, 22, 38, 0.56)",
          line: "rgba(177, 197, 255, 0.2)",
          glow: "#87C7FF",
          mint: "#78E6CC",
          peach: "#FFB9A8",
          lilac: "#B9B0FF"
        }
      },
      boxShadow: {
        aurora: "0 24px 80px rgba(72, 137, 255, 0.22)",
        soft: "0 14px 40px rgba(8, 12, 20, 0.45)",
        insetGlow: "inset 0 0 0 1px rgba(180, 205, 255, 0.22), inset 0 0 40px rgba(135, 199, 255, 0.12)"
      },
      borderRadius: {
        xl2: "1.25rem",
        xl3: "1.75rem"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" }
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.55", transform: "scale(1)" },
          "50%": { opacity: "0.95", transform: "scale(1.08)" }
        },
        drift: {
          "0%": { transform: "translate3d(0px, 0px, 0px) rotate(0deg)" },
          "50%": { transform: "translate3d(10px, -14px, 0px) rotate(4deg)" },
          "100%": { transform: "translate3d(0px, 0px, 0px) rotate(0deg)" }
        }
      },
      animation: {
        float: "float 5.5s ease-in-out infinite",
        pulseGlow: "pulseGlow 5s ease-in-out infinite",
        drift: "drift 11s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
