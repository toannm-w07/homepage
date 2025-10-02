// https://nuxt.com/docs/api/configuration/nuxt-config
export default ({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },

  // css: ["./assets/css/tailwind.css"],

  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },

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
      title: "WTech Homepage",
      meta: [
        { name: "description", content: "WTech Homepage" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
      ],
      link: [{ rel: "icon", type: "image/png", href: "/logo.png" }],
    },
  },
});
