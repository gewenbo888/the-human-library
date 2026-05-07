import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        serif: ["'Cormorant Garamond'", "'Source Han Serif SC'", "Georgia", "serif"],
        sans: ["'Inter Tight'", "'Source Han Sans SC'", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "monospace"],
      },
      colors: {
        ink: {
          50: "#fbf8f1",
          100: "#f3ecdb",
          200: "#e6d8b6",
          300: "#cdb888",
          400: "#a8915d",
          500: "#7a6a44",
          600: "#574a30",
          700: "#3a3120",
          800: "#221d13",
          900: "#13100a",
          950: "#0a0805",
        },
        ember: {
          50: "#fff8ec",
          100: "#ffeac4",
          200: "#ffd182",
          300: "#ffb340",
          400: "#fb9119",
          500: "#e7700a",
          600: "#bd5208",
          700: "#943d0c",
          800: "#793111",
          900: "#612910",
        },
      },
      animation: {
        "ember-flicker": "embFlicker 7s ease-in-out infinite",
        "slow-spin": "spin 60s linear infinite",
        "drift": "drift 22s ease-in-out infinite",
        "fade-in": "fadeIn 1.6s ease-out forwards",
      },
      keyframes: {
        embFlicker: {
          "0%, 100%": { opacity: "0.85", filter: "brightness(1)" },
          "20%": { opacity: "1", filter: "brightness(1.15)" },
          "55%": { opacity: "0.78", filter: "brightness(0.95)" },
          "75%": { opacity: "0.92", filter: "brightness(1.05)" },
        },
        drift: {
          "0%, 100%": { transform: "translate3d(0,0,0)" },
          "50%": { transform: "translate3d(20px,-30px,0)" },
        },
        fadeIn: {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
