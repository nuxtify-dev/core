import type { AppConfig as NuxtSchemaAppConfig } from 'nuxt/schema'
import type { AppConfig, AppConfigInput, NuxtifyConfig } from '@nuxt/schema'
import { describe, expectTypeOf, it } from 'vitest'
import type { useNuxtifyConfig } from '../src/runtime/composables/nuxtify'
import type { Link } from '../src/types/module'
import type { useAppConfig } from '#imports'

declare module '@nuxt/schema' {
  interface NuxtifyNavigationOptions {
    __testAdmin?: Link[]
  }

  interface NuxtifyNavigationConfig {
    __testAdmin?: Link[]
  }

  interface NuxtifyRoutesOptions {
    __testSignin?: string
  }

  interface NuxtifyRoutesConfig {
    __testSignin?: string
  }

  interface NuxtifyConfigInput {
    __testCustom?: string
  }

  interface NuxtifyConfig {
    __testCustom?: string
  }
}

describe('nuxtify config types', () => {
  it('types all guaranteed core defaults as non-optional on useNuxtifyConfig()', () => {
    type Config = ReturnType<typeof useNuxtifyConfig>

    expectTypeOf<Config['verboseLogs']>().toEqualTypeOf<boolean>()
    expectTypeOf<Config['brand']['name']>().toEqualTypeOf<string>()
    expectTypeOf<Config['brand']['logo']['width']>().toEqualTypeOf<number>()
    expectTypeOf<Config['routes']['privacy']>().toEqualTypeOf<string>()
    expectTypeOf<Config['routes']['terms']>().toEqualTypeOf<string>()
    expectTypeOf<Config['announcement']['show']>().toEqualTypeOf<boolean>()
    expectTypeOf<Config['announcement']['include']>().toEqualTypeOf<string[]>()
    expectTypeOf<Config['navigation']['secondary']>().toEqualTypeOf<Link[]>()
    expectTypeOf<Config['credits']['creator']['name']>().toEqualTypeOf<string>()
    expectTypeOf<Config['credits']['creator']['url']>().toEqualTypeOf<string>()
    expectTypeOf<Config['email']['support']>().toEqualTypeOf<string>()
  })

  it('keeps useNuxtifyConfig() and useAppConfig().nuxtify aligned across schema surfaces', () => {
    type FromComposable = ReturnType<typeof useNuxtifyConfig>
    type FromUseAppConfig = ReturnType<typeof useAppConfig>['nuxtify']

    expectTypeOf<FromComposable>().toEqualTypeOf<NuxtifyConfig>()
    expectTypeOf<FromComposable>().toEqualTypeOf<AppConfig['nuxtify']>()
    expectTypeOf<FromComposable>().toEqualTypeOf<NuxtSchemaAppConfig['nuxtify']>()
    expectTypeOf<FromUseAppConfig>().toEqualTypeOf<NuxtifyConfig>()
  })

  it('allows partial overrides in AppConfigInput while reflecting @nuxt/schema augmentations', () => {
    const partialInput: NonNullable<AppConfigInput['nuxtify']> = {
      brand: { logo: { width: 320 } },
      routes: { terms: '/legal/terms', __testSignin: '/signin' },
      navigation: { __testAdmin: [{ text: 'Admin', to: '/admin' }] },
      __testCustom: 'enabled',
    }

    expectTypeOf(partialInput).toMatchTypeOf<NonNullable<AppConfigInput['nuxtify']>>()
    expectTypeOf<ReturnType<typeof useNuxtifyConfig>['__testCustom']>().toEqualTypeOf<string | undefined>()
    expectTypeOf<ReturnType<typeof useNuxtifyConfig>['navigation']['__testAdmin']>().toEqualTypeOf<Link[] | undefined>()
    expectTypeOf<ReturnType<typeof useNuxtifyConfig>['routes']['__testSignin']>().toEqualTypeOf<string | undefined>()
    expectTypeOf<ReturnType<typeof useAppConfig>['nuxtify']['__testCustom']>().toEqualTypeOf<string | undefined>()
  })
})
