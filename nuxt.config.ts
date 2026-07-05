// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  modules: [
    '@nuxt/image',
  ],
  ssr: process.env.SSR,
  css: ['~~/assets/css/main.css'], // <-- Use the '~' alias
  devtools: { enabled: process.env.STAGE },
  vite: {
    plugins: [
      tailwindcss(),
    ],
  },
  ui: {
    skeleton: {
      base: 'animate-pulse rounded-md bg-elevated'
    }
  },
  compatibilityDate: '2024-04-03',
})
