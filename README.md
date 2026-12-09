<div align="center">
  <img src="./nuxtify-banner.png" alt="Nuxtify Core" />
</div>

# Nuxtify Core

Core foundation module for the Nuxtify ecosystem—pre-configuring [Nuxt 4](https://nuxt.com/), [Vuetify 3](https://vuetifyjs.com/), and [Nuxt Image](https://image.nuxt.com/) with shared UI primitives, composables, and utilities.

[![npm version][npm-version-src]][npm-version-href]
[![📖 Docs][docs-src]][docs-href]
[![🏀 Playground][playground-src]][playground-href]
[![License][license-src]][license-href]

> [!NOTE]
>
> **Public Preview:**
> This module is under active development. While it is already used to power a [handful of sites](https://nuxtify.dev/showcase) in production, expect things to change frequently. Breaking changes are called out in the [changelog](https://github.com/nuxtify-dev/core/blob/main/CHANGELOG.md).

## 🧩 What's Bundled

Installing `@nuxtify/core` automatically installs and pre-configures:

- **[Vuetify Nuxt Module](https://vuetify-nuxt-module.netlify.app/)** (`vuetify-nuxt-module`) — Vuetify 3 with Material Design Icons, a default color theme, and sensible global component defaults (`VBtn`, `VAlert`, `VFooter`, `VNumberInput`).
- **[Nuxt Image](https://image.nuxt.com/)** (`@nuxt/image`) — Fast, responsive, optimized images across [40+ image providers](https://image.nuxt.com/get-started/providers).

## ✨ Features

- **Core UI Primitives** — Auto-registered components ready to use or override: `AppLogo`, `AppAnnouncement`, `AppDialog`, `AppToast`, `AppError`, `AppLoading`, `AppCredits`, `AppPoweredBy`, and `NuxtifyImg` ([Components Reference](https://nuxtify.dev/docs/reference/components/app-and-layout)).
- **Theming & Global Defaults** — Customize colors, typography, and component styles in one place with [Vuetify global defaults](https://vuetifyjs.com/en/features/global-configuration/) ([Theming & Vuetify Guide](https://nuxtify.dev/docs/guides/customization/theming-and-vuetify)).
- **Composables & Utilities** — Auto-imported client, server, and shared helpers including `useNuxtifyConfig`, `useDialog`, `formRules`, and string, time, math, URL, and YouTube utilities ([Core Composables](https://nuxtify.dev/docs/reference/composables/core-composables) · [Utilities Reference](https://nuxtify.dev/docs/reference/schemas-and-utilities/utilities)).
- **Clean Override Architecture** — Low-priority auto-imports and global setup middleware so downstream Nuxtify modules and your app's local files always win cleanly ([Overriding Defaults](https://nuxtify.dev/docs/guides/customization/overriding-defaults)).
- **TypeScript & Vue 3 SFCs** — Full type safety for `appConfig.nuxtify`, module options, components, and composables.
- _(Coming soon)_ Light and dark mode toggle.

## ♾️ Why Nuxtify?

Generating code is cheap, maintaining it isn't. Nuxtify is a modular collection of [Nuxt modules](https://nuxt.com/docs/guide/concepts/modules) built around **progressive upgrading**: keep layout, theming, and infrastructure plumbing inside versioned packages updated via `npm update`, override only the components, layouts, composables, or utilities you outgrow, and give both developers and AI coding agents clean local conventions in Git.

Read [Why Nuxtify?](https://nuxtify.dev/why-nuxtify), the [Introduction](https://nuxtify.dev/docs/getting-started/introduction), and the [Overriding Defaults Guide](https://nuxtify.dev/docs/guides/customization/overriding-defaults) to learn more.

## 🗺️ Nuxtify Modules

| Module | Purpose | Docs |
| --- | --- | --- |
| **[`@nuxtify/core`](https://github.com/nuxtify-dev/core)** _(this module)_ | Core foundation (Vuetify 3, Nuxt Image, base UI primitives, composables & utils) | [Core Options](https://nuxtify.dev/docs/reference/configuration/core-options) |
| [`@nuxtify/pages`](https://github.com/nuxtify-dev/pages) | Single and multi-page website layouts, header/footer, navigation & forms | [Pages Options](https://nuxtify.dev/docs/reference/configuration/pages-options) |
| [`@nuxtify/cms`](https://github.com/nuxtify-dev/cms) | File-based CMS with Nuxt Content v3, Nuxt SEO, Zod schemas, docs & page blocks | [CMS Options](https://nuxtify.dev/docs/reference/configuration/cms-options) |
| [`@nuxtify/app`](https://github.com/nuxtify-dev/app) | Client-only SPA module for SaaS & AI tools _(v0.x deprecated; rewrite in progress)_ | [Modules Overview](https://nuxtify.dev/docs/getting-started/modules) |

See [Modules & Architecture](https://nuxtify.dev/docs/getting-started/modules) for how the ecosystem fits together.

## 🚀 Quick Start

To use this module in a [new](https://nuxt.com/docs/getting-started/installation) or existing Nuxt 4 project:

### 1. Install the module

```bash
npx nuxt module add @nuxtify/core
```

### 2. Configure `nuxt.config.ts`

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  modules: ['@nuxtify/core'],
  nuxtifyCore: {
    /* module options */
  },
})
```

### 3. Start building

- Follow the [Installation](https://nuxtify.dev/docs/getting-started/installation) and [Configuration](https://nuxtify.dev/docs/getting-started/configuration) guides.
- Try it in your browser with the [Playgrounds](https://nuxtify.dev/docs/getting-started/playgrounds).
- Ship to any Node.js, static, or edge host with the [Deployment Guide](https://nuxtify.dev/docs/guides/production/deployment).

## 🔧 Configuration

### Module options

Configure build-time options under `nuxtifyCore` in `nuxt.config.ts` and runtime brand, navigation, announcement, and credit settings under `nuxtify` in `app.config.ts`.

- [Core Options Reference](https://nuxtify.dev/docs/reference/configuration/core-options)
- [Module TypeScript Types](https://github.com/nuxtify-dev/core/blob/main/src/runtime/types/module.ts)

### Overriding the defaults

If you need to override a [component](https://nuxt.com/docs/guide/directory-structure/components), [page](https://nuxt.com/docs/guide/directory-structure/pages), or [layout](https://nuxt.com/docs/guide/directory-structure/layouts), create a file with the same name in the corresponding directory of your project. To override a [composable](https://nuxt.com/docs/guide/directory-structure/composables) or [utility](https://nuxt.com/docs/guide/directory-structure/utils), create a function with the same name in your project.

See the [Overriding Defaults Guide](https://nuxtify.dev/docs/guides/customization/overriding-defaults) for examples.

## ✅ Updates

See [✨ Release Notes](/CHANGELOG.md) and the [Upgrading & Troubleshooting Guide](https://nuxtify.dev/docs/guides/production/upgrading-and-troubleshooting).

```bash
# Minor and patch versions
npm update @nuxtify/core --save

# Major versions
npm install @nuxtify/core@latest --save
```

## ❤️ Contributing

Contributions are welcome!

- **Reporting Bugs:** [Open a new issue](https://github.com/nuxtify-dev/core/issues/new).
- **Suggestions:** Have ideas to enhance Nuxtify? [Open a feature request](https://github.com/nuxtify-dev/core/issues/new).
- **Local Development:** Submit a pull request using the commands below.

## 🏠 Local Development

```bash
# Install dependencies
npm install

# Generate type stubs
npm run dev:prepare

# Develop with the playground
npm run dev

# Build the playground
npm run dev:build

# Run ESLint & type checks
npm run lint
npm run test:types

# Run Vitest
npm run test
npm run test:watch
```

Learn more about [authoring Nuxt modules](https://nuxt.com/docs/guide/going-further/modules).

## ⚖️ License

[MIT](https://github.com/nuxtify-dev/core/blob/main/LICENSE)

<!-- Badges -->

[npm-version-src]: https://img.shields.io/npm/v/@nuxtify/core/latest.svg?style=flat&colorA=020420&colorB=00DC82&label=version
[npm-version-href]: https://npmx.dev/package/@nuxtify/core
[docs-src]: https://img.shields.io/badge/%F0%9F%93%96_Docs-nuxtify.dev-00DC82?labelColor=020420
[docs-href]: https://nuxtify.dev/docs
[playground-src]: https://img.shields.io/badge/%F0%9F%8F%80_Playground-Demo-00DC82?labelColor=020420
[playground-href]: https://stackblitz.com/github/nuxtify-dev/core?file=playground%2Fapp.vue
[license-src]: https://img.shields.io/npm/l/@nuxtify/core.svg?style=flat&colorA=020420&colorB=00DC82
[license-href]: https://npmx.dev/package/@nuxtify/core
