import { resolve } from 'node:path'

export default {
  ssr: true,

  css: [resolve(process.cwd(), 'assets/css/tailwind.css')],

  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },

  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: [
    "@nuxt/content",
    "@nuxt/eslint",
    "@nuxt/image",
    "@nuxt/scripts",
    "@nuxt/test-utils",
    "@nuxt/ui",
  ],

  app: {
    head: {
      title: 'WTech Homepage',
      meta: [
        { name: 'description', content: 'Landing page Nuxt 4 + Tailwind' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' }
      ],
      link: [
        { rel: 'icon', type: 'image/png', href: '/logo.png' }
      ]
    }
  }
}
