import tailwindcss from "@tailwindcss/vite"
// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  css: ["~/assets/css/tailwind.css"],
  modules: [
    '@nuxt/fonts',
    '@nuxt/icon/module',
    'nuxt-zod',
    '@nuxtjs/i18n',
    '@nuxtjs/cloudinary',
    'shadcn-nuxt',
    '@nuxtjs/sitemap',
    '@nuxtjs/robots'
  ],
  vite: { plugins: [tailwindcss()] },
  site: {
    url: process.env.NUXT_PUBLIC_SITE_URL || 'https://our-memories.example',
    name: 'Our Memories',
  },
  runtimeConfig: {
    cloudinaryCloudName:
      process.env.CLOUDINARY_CLOUD_NAME || process.env.VITE_PUBLIC_CLOUDINARY_CLOUD_NAME || '',
    cloudinaryApiKey: process.env.CLOUDINARY_API_KEY || '',
    cloudinaryApiSecret: process.env.CLOUDINARY_API_SECRET || '',
  },
  cloudinary: {
    cloudName:
      process.env.CLOUDINARY_CLOUD_NAME || process.env.VITE_PUBLIC_CLOUDINARY_CLOUD_NAME || '',
  },
  i18n: {
    locales: [
      { code: 'en', language: 'en-US', name: 'English' },
      { code: 'id', language: 'id-ID', name: 'Bahasa Indonesia' },
    ],
    defaultLocale: 'en',
    strategy: 'no_prefix',
    detectBrowserLanguage: false,
  },
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  nuxtZod: { zodVersion: "v4" },
  nitro: {
    externals: {
      external: ['zod'],
    },
  },
})
