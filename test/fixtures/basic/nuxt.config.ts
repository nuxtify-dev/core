import nuxtifyCore from '../../../src/module'

export default defineNuxtConfig({
  modules: [
    nuxtifyCore,
  ],
  nuxtifyCore: {
    brand: {
      domain: 'example.com',
    },
    announcement: {
      show: true,
      chipText: 'News',
      message: 'This is a test announcement!',
      include: ['/blog/**', '/'],
      exclude: ['/blog/drafts/**'],
    },
    credits: {
      creator: {
        name: 'Creator Studio',
        url: 'https://github.com/creator-studio',
      },
      prependText: 'Built by',
    },
  },
})
