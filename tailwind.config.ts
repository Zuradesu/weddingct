import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./sections/**/*.{ts,tsx}", "./illustrations/**/*.{ts,tsx}", "./animations/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { cream: "#FBF9F0", red: "#A52320", brown: "#79584C", dusty: "#B58C77", peach: "#E2B99D" },
      fontFamily: {
        display: ["var(--font-display)", "cursive"],
        serif: ["var(--font-serif)", "serif"],
        sans: ["var(--font-sans)", "sans-serif"],
        arabic: ["var(--font-arabic)", "serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
