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
    "/": { prerender: false },
    "/app/**": { ssr: false },
    "/api/**": { cors: true },

    "/_nuxt/**": {
      headers: {
        "cache-control": "public, max-age=31536000, immutable",
      },
    },
    "/_ipx/**": {
      headers: {
        "cache-control": "public, max-age=31536000, immutable",
      },
    },
    "/images/**": {
      headers: {
        "cache-control": "public, max-age=31536000, immutable",
      },
    },
    "/fonts/**": {
      headers: {
        "cache-control": "public, max-age=31536000, immutable",
      },
    },
  },

  // **Head global configuration untuk OG dan favicon**
  app: {
    head: {
      htmlAttrs: {
        lang: "en",
      },
      title: "YourPacker – AI Travel Planner & Smart Trip Itinerary Generator",
      meta: [
        {
          name: "description",
          content:
            "Plan your perfect trip with YourPacker, an AI-powered travel planner that creates smart itineraries, saves time, and helps you travel stress-free.",
        },
        { name: "robots", content: "index, follow" },
        {
          property: "og:title",
          content:
            "YourPacker – AI Travel Planner & Smart Trip Itinerary Generator",
        },
        {
          property: "og:description",
          content:
            "Plan your perfect trip with AI. YourPacker builds smart itineraries so you can focus on the adventure.",
        },
        { property: "og:type", content: "website" },
        { property: "og:url", content: "https://app.goitinerary.xyz/" },
        {
          property: "og:image",
          content: "https://app.goitinerary.xyz/images/home/hero-image.webp",
        },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "og:site_name", content: "YourPacker" },
        { property: "og:locale", content: "en_US" },
        { name: "twitter:card", content: "summary_large_image" },
        {
          name: "twitter:title",
          content: "YourPacker – AI Travel Planner",
        },
        {
          name: "twitter:description",
          content:
            "AI-powered travel planning that creates smart itineraries for stress-free adventures.",
        },
        {
          name: "twitter:image",
          content: "https://app.goitinerary.xyz/images/home/hero-image.webp",
        },
        { name: "twitter:site", content: "@yourpacker" },
      ],

      link: [
        {
          rel: "preload",
          as: "image",
          href: "/images/home/hero-image.webp",
          fetchpriority: "high",
        },
        { rel: "canonical", href: "https://app.goitinerary.xyz/" },
        {
          rel: "icon",
          type: "image/png",
          sizes: "32x32",
          href: "/favicon.ico",
        },
        {
          rel: "icon",
          type: "image/png",
          sizes: "16x16",
          href: "/favicon.ico",
        },
        {
          rel: "apple-touch-icon",
          sizes: "180x180",
          href: "/favicon.ico",
        },
        {
          rel: "preload",
          as: "font",
          href: "/fonts/Sora-VariableFont_wght.woff2",
          type: "font/woff2",
          crossorigin: "anonymous",
        },
      ],
      style: [
        {
          innerHTML: `
            @font-face {
              font-family: "Montserrat";
              src: url("/fonts/Montserrat-VariableFont_wght.woff2") format("woff2");
              font-weight: 100 900;
              font-display: swap;
            }
            @font-face {
              font-family: "Sora";
              src: url("/fonts/Sora-VariableFont_wght.woff2") format("woff2");
              font-weight: 100 900;
              font-display: swap;
            }
            html {
              font-family: system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
            }
          `,
          processTemplateParams: true,
        },
      ],
    },
  },
  image: {
    screens: {
      sm: 320,
      md: 640,
      lg: 768,
      xl: 1024,
    },
    presets: {
      default: {
        sizes: "sm:100vw md:50vw lg:580px",
        quality: 70,
        format: "webp",
      },
    },
  },
});
