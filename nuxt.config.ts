import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",

  modules: [
    "@nuxt/image",
    "@nuxt/icon",
    "@pinia/nuxt",
    "pinia-plugin-persistedstate/nuxt",
  ],

  css: ["~/assets/css/main.css"],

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

  devServer: {
    port: 3007,
  },

  runtimeConfig: {
    UNSPLASH_ACCESS_KEY: process.env.UNSPLASH_ACCESS_KEY,
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE || "https://api.example.com",
      GOOGLE_MAPS_API_KEY: process.env.NUXT_PUBLIC_GOOGLE_MAPS_API_KEY,
    },
  },

  routeRules: {
    "/": { prerender: true },
    "/app/**": { ssr: false },
    "/api/**": {
      cors: true,
    },
  },

  // **Head global configuration untuk OG dan favicon**
  app: {
    head: {
      title: "YourPacker",
      meta: [
        {
          name: "description",
          content:
            "    AI takes care of the details, so you can focus on the adventure.",
        },
        // Open Graph
        { property: "og:title", content: "Your Packer" },
        {
          property: "og:description",
          content:
            "    AI takes care of the details, so you can focus on the adventure.",
        },
        { property: "og:type", content: "website" },
        { property: "og:url", content: "https://goitinerary.xyz/" },
        { name: "twitter:image", content: "/images/icons/logo.webp" },
        // Twitter card
        { name: "twitter:title", content: "Your Packer" },
        {
          name: "twitter:description",
          content:
            "    AI takes care of the details, so you can focus on the adventure.",
        },
        { name: "twitter:image", content: "/images/icons/logo.webp" },
      ],
      link: [
        // Favicon
        { rel: "icon", type: "image/png", href: "/favicon.ico" },
        { rel: "apple-touch-icon", href: "/favicon.ico" },
      ],
    },
  },
});
