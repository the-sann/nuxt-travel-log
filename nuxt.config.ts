
import tailwindcss from "@tailwindcss/vite";
import "./lib/env"
export default defineNuxtConfig({
  modules: ['@nuxt/eslint', '@nuxt/icon/module', '@nuxtjs/color-mode'],
  compatibilityDate: '2025-07-15',
  css: ['~/assets/css/main.css'],
  devtools: { enabled: true },
    vite: {
    plugins: [
      tailwindcss(),
    ],
  },
  colorMode: {
    dataValue: 'theme',
  },
  eslint:{
    config:{
      standalone:false,
    }
  }
  
})
