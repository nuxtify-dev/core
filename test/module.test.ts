import type { Nuxt } from '@nuxt/schema'
import { createResolver, runWithNuxtContext } from '@nuxt/kit'
import { describe, expect, it } from 'vitest'
import coreModule from '../src/module'
import type { ModuleOptions } from '../src/types/module'

interface MockImport {
  name: string
  as?: string
  from: string
  priority?: number
}

interface MockNitroConfig {
  imports?: {
    dirs?: string[]
  }
}

interface MockNitroTypesOptions {
  references: Array<{ path?: string, types?: string }>
  declarations: string[]
}

type ModuleRunner = (options: ModuleOptions, nuxt: Nuxt) => Promise<unknown>

describe('core module auto-import precedence', () => {
  it('assigns priority -30 to @nuxtify/core runtime auto-imports and prepends server import dirs', async () => {
    const { resolve } = createResolver(import.meta.url)
    const runtimeComposable = resolve('../src/runtime/composables/dialog.ts')
    const runtimeUtil = resolve('../src/runtime/utils/url.ts')
    const runtimeSharedUtil = resolve('../src/runtime/shared/utils/text.ts')
    const appComposable = resolve('../playground/app/composables/dialog.ts')

    const imports: MockImport[] = [
      { name: 'useDialog', from: appComposable, priority: 0 },
      { name: 'useDialog', from: runtimeComposable },
      { name: 'matchRoute', from: runtimeUtil },
      { name: 'titleCase', from: runtimeSharedUtil },
    ]
    const nitroConfig: MockNitroConfig = {
      imports: {
        dirs: ['/app/server/utils'],
      },
    }
    const nitroTypes: MockNitroTypesOptions = {
      references: [],
      declarations: [],
    }

    const nuxt = {
      version: '4.0.0',
      options: {
        appConfig: {},
        components: [],
      },
      hook: (name: string, cb: (arg: never) => void) => {
        if (name === 'imports:extend') {
          (cb as (items: MockImport[]) => void)(imports)
        }
        else if (name === 'nitro:config') {
          (cb as (config: MockNitroConfig) => void)(nitroConfig)
        }
        else if (name === 'nitro:prepare:types') {
          (cb as (options: MockNitroTypesOptions) => void)(nitroTypes)
        }
      },
      callHook: async () => {},
    } as unknown as Nuxt

    await runWithNuxtContext(nuxt, () => (coreModule as unknown as ModuleRunner)({}, nuxt))

    expect(imports[0]?.priority).toBe(0)
    expect(imports[1]?.priority).toBe(-30)
    expect(imports[2]?.priority).toBe(-30)
    expect(imports[3]?.priority).toBe(-30)

    const serverDirs = nitroConfig.imports?.dirs ?? []
    expect(serverDirs[serverDirs.length - 1]).toBe('/app/server/utils')
    expect(serverDirs.length).toBeGreaterThan(1)
    expect(nitroTypes.references).toEqual([
      expect.objectContaining({
        path: expect.stringMatching(/(?:types\.d\.mts|module\.ts)$/),
      }),
    ])
  })
})
