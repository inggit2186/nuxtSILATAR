// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  devtools: { enabled: true },

  // Source directory
  srcDir: 'src/',

  // Base URL for deployment
  baseURL: '/v2',
  routeRules: {
    '/': { prerender: true },
    '/login': { ssr: true },
    '/admin/**': { ssr: false },
    '/dashboard': { ssr: true },
    '/profile/**': { ssr: false },
    '/madrasah/**': { ssr: false },
  },

  // Modules
  modules: [
    '@nuxtjs/tailwindcss',
    '@pinia/nuxt',
    '@vueuse/nuxt',
  ],

  // Tailwind CSS
  tailwindcss: {
    cssPath: '~/assets/css/main.css',
    configPath: 'tailwind.config.ts',
  },

  // Pinia
  pinia: {
    storesDirs: ['./stores/**'],
  },

  // Runtime config
  runtimeConfig: {
    public: {
      apiBaseUrl: process.env.API_BASE_URL || 'https://ptsp.kemenagtanahdatar.cloud/api/v1',
      appName: 'SI-LATAR',
      appVersion: '2.0.0',
    },
  },

  // App configuration
  app: {
    head: {
      title: 'SI-LATAR',
      titleTemplate: '%s - SI-LATAR',
      htmlAttrs: {
        lang: 'id',
      },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Sistem Layanan Terpadu Kementerian Agama Tanah Datar' },
        { name: 'theme-color', content: '#1e40af' },
        { name: 'apple-mobile-web-app-capable', content: 'yes' },
        { name: 'apple-mobile-web-app-status-bar-style', content: 'default' },
        { name: 'apple-mobile-web-app-title', content: 'SILATAR' },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
      ],
    },
  },

  // Auto-imports
  imports: {
    dirs: ['stores', 'composables', 'utils'],
  },

  // CSS
  css: ['~/assets/css/main.css'],

  // PostCSS
  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },
})