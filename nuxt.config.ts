// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/icon'],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  icon: { mode: 'svg' },
  app: {
    pageTransition: {
      name: 'page-slide',
      mode: 'in-out',
    },
    layoutTransition: {
      name: 'page-slide',
      mode: 'in-out',
    },
  },
})
