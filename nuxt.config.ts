import env from './app/lib/env.ts'
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  modules: [
    '@nuxt/icon',
    '@nuxt/image',
    '@nuxtjs/color-mode',
    '@nuxtjs/sitemap',
    '@nuxtjs/robots',
    '@nuxt/eslint',
    '@nuxt/fonts',
  ],
  components: [{ path: '~/components', pathPrefix: false }],
  imports: { dirs: ['composables/**'] },

  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],

  app: {
    head: {
      htmlAttrs: { lang: 'fa' },
      title: 'جست‌وجوی بلیط قطار',
      titleTemplate: '%s · جست‌وجوی بلیط قطار',
      meta: [
        {
          name: 'description',
          content: 'جست‌وجوی بلیط قطار',
        },
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        { name: 'theme-color', content: '#f4f6f8', media: '(prefers-color-scheme: light)' },
        { name: 'theme-color', content: '#0b1220', media: '(prefers-color-scheme: dark)' },
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/assets/images/logo.svg' }],
    },
  },

  site: {
    url: env.NUXT_PUBLIC_SITE_URL,
    name: 'جست‌وجوی بلیط قطار',
    defaultLocale: 'fa',
  },

  image: {
    format: ['webp'],
  },

  colorMode: { classSuffix: '', preference: 'system', fallback: 'light' },

  icon: {
    clientBundle: { scan: true },
    serverBundle: 'local',
  },

  fonts: {
    provider: 'local',
    families: [
      {
        name: 'YekanBakhFa',
        src: '/assets/fonts/YekanBakhFaNum/YekanBakhFaNum-Regular.woff2',
        weight: 400,
        style: 'normal',
        preload: true,
      },
    ],
  },

  runtimeConfig: {
    public: { apiBaseUrl: env.NUXT_PUBLIC_API_BASE_URL },
  },

  vite: { plugins: [tailwindcss()] },
})
