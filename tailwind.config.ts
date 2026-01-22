import type { Config } from "tailwindcss";

export default {
  content: [
    "./app.vue",
    "./app/**/*.{vue,js,ts}",
    "./components/**/*.{vue,js,ts}",
    "./layouts/**/*.{vue,js,ts}",
    "./pages/**/*.{vue,js,ts}",
  ],
  theme: {
    screens: {
      sm: "320px",
      md: "640px",
      lg: "768px",
      xl: "1024px",
    },
    extend: {},
  },
  plugins: [],
} satisfies Config;
