import { existsSync } from 'node:fs'
import {
  addComponentsDir,
  addImportsDir,
  addRouteMiddleware,
  addServerImportsDir,
  createResolver,
  defineNuxtModule,
  useLogger,
} from '@nuxt/kit'
import type { NuxtifyConfig } from '@nuxt/schema'
import { defu } from 'defu'
import { name, version } from '../package.json'

// Types
import type {
  AnnouncementOptions,
  BrandOptions,
  CreditsOptions,
  EmailOptions,
  Link,
  ModuleOptions,
  NavigationItem,
  NavigationOptions,
  ResolvedBrandConfig,
  ResolvedCreditsConfig,
  RoutesOptions,
  TitledLinks,
} from './types/module'

export type {
  AnnouncementOptions,
  BrandLogoOptions,
  BrandOptions,
  CreatorOptions,
  CreditsOptions,
  EmailOptions,
  Link,
  ModuleOptions,
  NavigationItem,
  NavigationOptions,
  ResolvedBrandConfig,
  ResolvedCreditsConfig,
  RoutesOptions,
  TitledLinks,
} from './types/module'
export type {
  NuxtifyAnnouncementConfig,
  NuxtifyAnnouncementOptions,
  NuxtifyBrandConfig,
  NuxtifyBrandOptions,
  NuxtifyConfig,
  NuxtifyConfigInput,
  NuxtifyCreditsConfig,
  NuxtifyCreditsOptions,
  NuxtifyEmailConfig,
  NuxtifyEmailOptions,
  NuxtifyNavigationConfig,
  NuxtifyNavigationOptions,
  NuxtifyRoutesConfig,
  NuxtifyRoutesOptions,
} from '@nuxt/schema'

/* eslint-disable @typescript-eslint/no-empty-object-type */
declare module '@nuxt/schema' {
  /** Augmentable brand input shape (for `app.config.ts` / `defineAppConfig`). */
  interface NuxtifyBrandOptions extends BrandOptions {}

  /** Augmentable routes input shape (for `app.config.ts` / `defineAppConfig`). */
  interface NuxtifyRoutesOptions extends RoutesOptions {}

  /** Augmentable announcement input shape (for `app.config.ts` / `defineAppConfig`). */
  interface NuxtifyAnnouncementOptions extends AnnouncementOptions {}

  /** Augmentable navigation input shape (for `app.config.ts` / `defineAppConfig`). */
  interface NuxtifyNavigationOptions extends NavigationOptions {}

  /** Augmentable credits input shape (for `app.config.ts` / `defineAppConfig`). */
  interface NuxtifyCreditsOptions extends CreditsOptions {}

  /** Augmentable email input shape (for `app.config.ts` / `defineAppConfig`). */
  interface NuxtifyEmailOptions extends EmailOptions {}

  /**
   * Augmentable `appConfig.nuxtify` input shape.
   *
   * Downstream modules and layers should augment this interface via `declare module '@nuxt/schema'`.
   */
  interface NuxtifyConfigInput {
    verboseLogs?: boolean
    brand?: NuxtifyBrandOptions
    routes?: NuxtifyRoutesOptions
    announcement?: NuxtifyAnnouncementOptions
    navigation?: NuxtifyNavigationOptions
    credits?: NuxtifyCreditsOptions
    email?: NuxtifyEmailOptions
  }

  /** Augmentable resolved runtime brand shape. */
  interface NuxtifyBrandConfig extends ResolvedBrandConfig {}

  /** Augmentable resolved runtime routes shape. */
  interface NuxtifyRoutesConfig extends Required<RoutesOptions> {}

  /** Augmentable resolved runtime announcement shape. */
  interface NuxtifyAnnouncementConfig extends Required<AnnouncementOptions> {}

  /** Augmentable resolved runtime navigation shape. */
  interface NuxtifyNavigationConfig extends Required<NavigationOptions> {}

  /** Augmentable resolved runtime credits shape. */
  interface NuxtifyCreditsConfig extends ResolvedCreditsConfig {}

  /** Augmentable resolved runtime email shape. */
  interface NuxtifyEmailConfig extends Required<EmailOptions> {}

  /**
   * Augmentable resolved runtime `appConfig.nuxtify` shape (guaranteed defaults are required).
   *
   * Downstream modules and layers should augment this interface via `declare module '@nuxt/schema'`.
   */
  interface NuxtifyConfig {
    verboseLogs: boolean
    brand: NuxtifyBrandConfig
    routes: NuxtifyRoutesConfig
    announcement: NuxtifyAnnouncementConfig
    navigation: NuxtifyNavigationConfig
    credits: NuxtifyCreditsConfig
    email: NuxtifyEmailConfig
  }

  interface AppConfigInput {
    nuxtify?: NuxtifyConfigInput
  }

  interface AppConfig {
    nuxtify: NuxtifyConfig
  }
}
/* eslint-enable @typescript-eslint/no-empty-object-type */

declare module 'nuxt/schema' {
  interface AppConfig {
    nuxtify: NuxtifyConfig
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
          icons: {
            defaultSet: 'mdi',
            sets: [{
              name: 'mdi',
              cdn: 'https://cdn.jsdelivr.net/npm/@mdi/font@latest/css/materialdesignicons.min.css',
            }],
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
      secondary: [] as Link[],
      altPrimary: [] as TitledLinks[],
      altSecondary: [] as Link[],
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
  } satisfies NuxtifyConfig,
  async setup(resolvedOptions, nuxt) {
    const { resolve } = createResolver(import.meta.url)
    const logger = useLogger('nuxtify-core')

    if (resolvedOptions.verboseLogs) logger.info('Verbose logging enabled.')

    // Expose module options to app config
    nuxt.options.appConfig.nuxtify = defu(nuxt.options.appConfig.nuxtify || {}, {
      ...resolvedOptions,
    })

    // Ensure Nitro server TypeScript project loads @nuxtify/core's AppConfig/NuxtifyConfig augmentations
    const moduleTypesPath = existsSync(resolve('./types.d.mts'))
      ? resolve('./types.d.mts')
      : resolve('./module.ts')
    nuxt.hook('nitro:prepare:types', ({ references }) => {
      references.push({ path: moduleTypesPath })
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
