import { fileURLToPath } from 'node:url'
import { describe, it, expect } from 'vitest'
import { setup, $fetch } from '@nuxt/test-utils/e2e'

describe('ssr', async () => {
  await setup({
    rootDir: fileURLToPath(new URL('./fixtures/basic', import.meta.url)),
  })

  it('renders the index page and respects announcement route filtering', async () => {
    // Get response to a server-rendered page with `$fetch`.
    const indexHtml = await $fetch('/')
    expect(indexHtml).toContain('<div>basic</div>')
    expect(indexHtml).toContain('NEWS')
    expect(indexHtml).toContain('This is a test announcement!')

    // Route on include list (wildcard) -> Should display
    const blogPostHtml = await $fetch('/blog/my-post')
    expect(blogPostHtml).toContain('NEWS')
    expect(blogPostHtml).toContain('This is a test announcement!')

    // Route on both include and exclude lists (wildcard overlap) -> Should NOT display
    const blogDraftHtml = await $fetch('/blog/drafts/post-1')
    expect(blogDraftHtml).not.toContain('This is a test announcement!')

    // Route not on include list -> Should NOT display
    const adminHtml = await $fetch('/admin/dashboard')
    expect(adminHtml).not.toContain('This is a test announcement!')

    const aboutHtml = await $fetch('/about')
    expect(aboutHtml).not.toContain('This is a test announcement!')
  })

  it('renders AppCredits with smart external link handling and preserves user URLs', async () => {
    // External URL (default in fixture) -> opens in new tab with rel="noopener noreferrer", no auto-UTMs
    const externalHtml = await $fetch<string>('/')
    const externalAnchor = externalHtml.match(/<a[^>]*>Creator Studio<\/a>/)?.[0]
    expect(externalAnchor).toBeDefined()
    expect(externalAnchor).toContain('href="https://github.com/creator-studio"')
    expect(externalAnchor).not.toContain('utm_source')
    expect(externalAnchor).toContain('target="_blank"')
    expect(externalAnchor).toContain('rel="noopener noreferrer"')

    // Custom user-provided UTM params -> preserved verbatim
    const customUtmHtml = await $fetch<string>('/?creatorUrl=https%3A%2F%2Fagency.dev%2Fwork%3Futm_source%3Dcustom')
    const customUtmAnchor = customUtmHtml.match(/<a[^>]*>Creator Studio<\/a>/)?.[0]
    expect(customUtmAnchor).toBeDefined()
    expect(customUtmAnchor).toContain('href="https://agency.dev/work?utm_source=custom"')
    expect(customUtmAnchor).toContain('target="_blank"')
    expect(customUtmAnchor).toContain('rel="noopener noreferrer"')

    // Relative internal path -> no target="_blank" or rel
    const internalPathHtml = await $fetch<string>('/?creatorUrl=%2Fabout')
    const internalPathAnchor = internalPathHtml.match(/<a[^>]*>Creator Studio<\/a>/)?.[0]
    expect(internalPathAnchor).toBeDefined()
    expect(internalPathAnchor).toContain('href="/about"')
    expect(internalPathAnchor).not.toContain('target="_blank"')
    expect(internalPathAnchor).not.toContain('rel=')

    // Same-domain absolute URL -> no target="_blank" or rel
    const sameDomainHtml = await $fetch<string>('/?creatorUrl=https%3A%2F%2Fexample.com%2Fteam')
    const sameDomainAnchor = sameDomainHtml.match(/<a[^>]*>Creator Studio<\/a>/)?.[0]
    expect(sameDomainAnchor).toBeDefined()
    expect(sameDomainAnchor).toContain('href="https://example.com/team"')
    expect(sameDomainAnchor).not.toContain('target="_blank"')
    expect(sameDomainAnchor).not.toContain('rel=')

    // Non-HTTP protocol (mailto:) -> no target="_blank" or rel
    const mailtoHtml = await $fetch<string>('/?creatorUrl=mailto%3Ahello%40example.com')
    const mailtoAnchor = mailtoHtml.match(/<a[^>]*>Creator Studio<\/a>/)?.[0]
    expect(mailtoAnchor).toBeDefined()
    expect(mailtoAnchor).toContain('href="mailto:hello@example.com"')
    expect(mailtoAnchor).not.toContain('target="_blank"')
    expect(mailtoAnchor).not.toContain('rel=')

    // Empty URL -> renders plain text span without anchor
    const noUrlHtml = await $fetch<string>('/?creatorUrl=')
    expect(noUrlHtml).not.toMatch(/<a[^>]*>Creator Studio<\/a>/)
    expect(noUrlHtml).toMatch(/<span[^>]*>Creator Studio<\/span>/)
  })
})
