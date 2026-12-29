import tailwindcss from "@tailwindcss/vite";

import env from "./lib/env";

export default defineNuxtConfig({
  modules: [
    "@nuxt/eslint",
    "@nuxt/icon/module",
    "@nuxtjs/color-mode",
    "@pinia/nuxt",
    "@vee-validate/nuxt",
    "nuxt-csurf",
    "nuxt-maplibre",
    "nuxt-easy-lightbox",
  ],
  csurf: {
    encryptSecret: env.NUXT_CSURF_ENCRYPT_SECRET,
  },
  compatibilityDate: "2025-07-15",
  css: ["~/assets/css/main.css"],
  runtimeConfig: {
    public: {
      s3BucketUrl: env.S3_BUCKET_URL,
    },
  },
  devtools: { enabled: true },
  vite: {
    plugins: [
      tailwindcss(),
    ],
    optimizeDeps: {
      include: [
        "maplibre-gl",
      ],
    },
    server: {
      watch: {
        ignored: ["./docker-data/*"],
      },
    },
  },
  colorMode: {
    dataValue: "theme",
  },
  eslint: {
    config: {
      standalone: false,
    },
  },

});
