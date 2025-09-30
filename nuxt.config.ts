import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  // Mode universal default (SSR). Untuk "frontend-only" bisa set ssr:false (lihat catatan performa di bawah).
  compatibilityDate: "2025-07-15",

  app: {
    pageTransition: { name: "page", mode: "out-in" },
    layoutTransition: { name: "layout", mode: "out-in" },
  },

  modules: [
    "@nuxt/fonts",
    "@nuxt/image",
    "@nuxt/icon",
    "@pinia/nuxt",
    "pinia-plugin-persistedstate/nuxt",
  ],

  css: ["~/assets/css/main.css"],

  // Tailwind v4 via Vite plugin
  vite: {
    plugins: [tailwindcss()],
    build: { target: "esnext", cssCodeSplit: true, minify: "esbuild" },
    optimizeDeps: { include: ["vue", "vue-router"] },
    define: {
      "import.meta.env.VITE_FIREBASE_APIKEY": JSON.stringify(
        process.env.NUXT_APP_APIKEY
      ),
      "import.meta.env.VITE_FIREBASE_AUTHDOMAIN": JSON.stringify(
        process.env.NUXT_APP_AUTHDOMAIN
      ),
      "import.meta.env.VITE_FIREBASE_PROJECTID": JSON.stringify(
        process.env.NUXT_APP_PROJECTID
      ),
      "import.meta.env.VITE_FIREBASE_STORAGEBUCKET": JSON.stringify(
        process.env.NUXT_APP_STORAGEBUCKET
      ),
      "import.meta.env.VITE_FIREBASE_MESSAGINGSENDERID": JSON.stringify(
        process.env.NUXT_APP_MESSAGINGSENDERID
      ),
      "import.meta.env.VITE_FIREBASE_APPID": JSON.stringify(
        process.env.NUXT_APP_APPID
      ),
      "import.meta.env.VITE_API_URL": JSON.stringify(process.env.NUXT_API_URL),
    },
  },

  // Font & Image
  fonts: {
    provider: "google",
    defaults: {
      weights: [400, 500, 600, 700], // ambil seperlunya supaya file kecil
      styles: ["normal", "italic"],
      subsets: ["latin", "latin-ext"],
    },
    families: [{ name: "Montserrat", provider: "google", global: true }],
  },

  // Runtime config untuk base API (aman untuk frontend)
  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE || "https://api.example.com",
    },
  },

  // Persisted state defaults (bisa di-override per store)
  piniaPluginPersistedstate: {
    storage: "cookies",
    cookieOptions: { sameSite: "lax", secure: true },
  },

  // Contoh route rules performa (lihat bagian performa)
  routeRules: {
    "/": { prerender: true },
    "/app/**": { ssr: false },
  },
});
