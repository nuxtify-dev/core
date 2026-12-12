import type { AppConfig } from 'nuxt/schema'
// TODO: Revisit importing `useHead` from `#imports` when updating to the latest version of Nuxt (previously broke builds).
import { useHead } from '@unhead/vue'
import { useAppConfig } from '#imports'

export const useNuxtifyConfig = (): AppConfig['nuxtify'] => useAppConfig().nuxtify

export const useNuxtifySiteTitle = ({
  separator = '|',
  siteName = '',
}: { separator?: string, siteName?: string } = {}) => {
  // App state
  const nuxtifyConfig = useNuxtifyConfig()

  useHead({
    titleTemplate: `%s ${separator} ${siteName || nuxtifyConfig.brand.name}`,
  })
}
