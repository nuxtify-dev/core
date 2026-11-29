import {
  addComponentsDir,
  addImportsDir,
  addRouteMiddleware,
  addServerImportsDir,
  createResolver,
  defineNuxtModule,
  useLogger,
} from '@nuxt/kit'
import { defu } from 'defu'
import { name, version } from '../package.json'

// Types
import type { ModuleOptions, NavigationItem } from './types/module'

export type { Link, ModuleOptions, NavigationItem, TitledLinks } from './types/module'

declare module '@nuxt/schema' {
  interface AppConfigInput {
    nuxtify?: ModuleOptions
  }
  interface AppConfig {
    nuxtify: ModuleOptions
  }
}

export default defineNuxtModule<ModuleOptions>().with({
  meta: {
    name,
    version,
    configKey: 'nuxtifyCore',
    compatibility: {
      nuxt: '>=4.0.0',
    },
  },
  moduleDependencies: {
    '@nuxt/image': {
      version: '>=2.0.0',
    },
    'vuetify-nuxt-module': {
      version: '>=0.19.5',
      defaults: {
        vuetifyOptions: {
          theme: {
            themes: {
              light: {
                colors: {
                  primary: '#020420',
                  secondary: '#00DC82',
                  background: '#fff',
                },
              },
            },
          },
          defaults: {
            VBtn: { color: 'secondary', variant: 'flat', class: 'text-none' },
            VAlert: {
              VBtn: { color: 'inherit' },
            },
            VFooter: {
              VBtn: { color: 'inherit' },
            },
            VNumberInput: {
              VBtn: { color: 'inherit', variant: 'inherit' },
            },
          },
        },
      },
    },
  },
  defaults: {
    // Logs
    verboseLogs: false,

    // Brand
    brand: {
      name: '',
      domain: '',
      tagline: '',
      logo: {
        lightUrl: '',
        darkUrl: '',
        width: 200,
        mobileWidth: 160,
        height: 50,
        mobileHeight: 40,
        format: 'webp',
      },
    },

    // Routes
    routes: {
      privacy: '/privacy',
      terms: '/terms',
    },

    // Announcement
    announcement: {
      show: false,
      message: '',
      chipText: '',
      chipColor: '',
      buttonText: '',
      buttonUrl: '',
      include: [] as string[],
      exclude: [] as string[],
    },

    // Navigation
    navigation: {
      primary: [] as NavigationItem[],
      secondary: [],
      altPrimary: [],
      altSecondary: [],
    },

    // Credits
    credits: {
      creator: {
        name: '',
        domain: '',
      },
      prependText: '',
      appendText: '',
      showPoweredBy: true,
    },

    // Email
    email: {
      general: '',
      support: '',
    },
  },
  async setup(resolvedOptions, nuxt) {
    const { resolve } = createResolver(import.meta.url)
    const logger = useLogger('nuxtify-core')

    if (resolvedOptions.verboseLogs) logger.info('Verbose logging enabled.')

    // Expose module options to app config
    nuxt.options.appConfig.nuxtify = defu(nuxt.options.appConfig.nuxtify || {}, {
      ...resolvedOptions,
    })

    // Components
    addComponentsDir({
      path: resolve('./runtime/components'),
    })

    const runtimeImportDirs = [
      `${resolve('./runtime/composables')}/`,
      `${resolve('./runtime/utils')}/`,
      `${resolve('./runtime/shared/utils')}/`,
    ]

    // Composables
    addImportsDir(resolve('./runtime/composables'))
    addServerImportsDir(resolve('./runtime/server/composables'), { prepend: true })

    // Utils - App
    addImportsDir(resolve('./runtime/utils'))

    // Utils - Server
    addServerImportsDir(resolve('./runtime/server/utils'), { prepend: true })

    // Utils - Shared
    addImportsDir(resolve('./runtime/shared/utils'))
    addServerImportsDir(resolve('./runtime/shared/utils'), { prepend: true })

    // Lower priority so higher-level Nuxtify modules, layers, and host app overrides always win
    nuxt.hook('imports:extend', (imports) => {
      for (const imp of imports) {
        if (runtimeImportDirs.some(dir => imp.from.startsWith(dir))) {
          imp.priority = -30
        }
      }
    })

    // Middleware
    addRouteMiddleware({
      name: 'setup',
      path: resolve('./runtime/middleware/setup'),
      global: true,
    })
  },
})
