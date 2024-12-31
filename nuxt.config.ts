// https://nuxt.com/docs/api/configuration/nuxt-config

export default defineNuxtConfig({
  compatibilityDate: "2024-04-03",
  devtools: { enabled: false },
  ssr: false,

  components: {
    dirs: ["~/components"],
  },
  css: [
    // "@/assets/css/main.scss",
    "bootstrap-icons/font/bootstrap-icons.css",
    "@/assets/css/tailwind.css",
  ],

  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },

  app: {
    head: {
      charset: "utf-8",
      viewport: "width=device-width, initial-scale=1",
      title: "Nuxt 3 App",
      meta: [
        {
          name: "description",
          content: "Realworld Conduit was built by Nuxt3, Vue3, Quasar and etc",
        },
      ],
      link: [
        { rel: "icon", type: "image/x-icon", href: "" },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Hanuman:wght@400;700&display=swap",
        },
        {
          rel: "stylesheet",
          href: "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css",
        },
        // {
        //   rel: "stylesheet",
        //   href: "https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.css",
        // },
        // {
        //   href: "https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha3/dist/css/bootstrap.min.css",
        //   rel: "stylesheet",
        //   integrity:
        //     "sha384-KK94CHFLLe+nY2dmCWGMq91rCGa5gtU4mk92HdvYe+M/SXH301p5ILy+dN9+nJOZ",
        //   crossorigin: "anonymous",
        // },
      ],
    },
  },

  modules: [
    "@pinia/nuxt",
    "@nuxt/image",
    "@nuxtjs/i18n",
    "@nuxt/icon",
    "nuxt-mongoose",
  ],

  image: {},

  // from nuxt icon, please go to website https://nuxt.com/modules/icon
  icon: {
    provider: "server",
    size: "1.5em",
    mode: "css",
  },

  i18n: {
    locales: [
      {
        code: "kh",
        name: "Khmer",
        file: "kh.js",
      },
      {
        code: "en",
        name: "English",
        file: "en.js",
      },
    ],
    defaultLocale: "kh",
    langDir: "lang/",
    // vueI18n: "./i18n.config.ts",
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: "i18n_redirected",
      redirectOn: "root",
    },
  },

  // runtimeConfig: {
  //   public: {
  //     API_URL: process.env.BASE_URL,
  //     baseURL: process.env.API_URL,
  //     headers: {
  //       "Content-Type": "application/json",
  //     },
  //   },
  // },

  // runtimeConfig: {
  //   public: {
  //     API_URL: process.env.API_URL,
  //     // BASE_URL: process.env.BASE_URL,
  //   },
  // },

  plugins: [
    "~/plugins/sweetalert.ts",
    // "~/plugins/bootstrapVue.ts",
    "~/plugins/formWizard.ts",
    // "~/plugins/inertia.client.ts",
    "~/plugins/axios.js",
  ],

  pinia: {
    storesDirs: ["./store/**"],
  },

  build: {
    transpile: ["bootstrap-vue-3", "tailwindcss"],
  },

  nitro: {
    devProxy: {
      "/api/": { target: "http://localhost:5000/api", changeOrigin: true },
    },
  },
});
