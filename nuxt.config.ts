// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxt/icon'],
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  icon: { mode: 'svg' },
  vue: {
    compilerOptions: {
      // Render the native <search> element consistently on the server and client.
      isCustomElement: tag => tag === 'search',
    },
  },
  app: {
    pageTransition: {
      name: 'page-slide',
      type: 'animation',
    },
    layoutTransition: {
      name: 'shell-slide',
    },
  },
})
