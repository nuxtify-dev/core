export interface Link {
  text: string
  description?: string
  to?: string
  href?: string
  icon?: string
  openInNew?: boolean
}

export interface TitledLinks {
  title: string
  links: Link[]
}

export type NavigationItem = Link | TitledLinks

export interface BrandLogoOptions {
  /**
   * The URL of the light logo.
   *
   * @default ""
   */
  lightUrl?: string
  /**
   * The URL of the dark logo.
   *
   * @default ""
   */
  darkUrl?: string
  /**
   * The width of the logo.
   *
   * @default 200
   */
  width?: number
  /**
   * The width of the logo on mobile.
   *
   * @default 160
   */
  mobileWidth?: number
  /**
   * The height of the logo.
   *
   * @default 50
   */
  height?: number
  /**
   * The height of the logo on mobile.
   *
   * @default 40
   */
  mobileHeight?: number
  /**
   * The format of the logo.
   *
   * @default "webp"
   */
  format?: string
}

export interface BrandOptions {
  /**
   * The name of the brand.
   *
   * @default ""
   */
  name?: string
  /**
   * The domain of the brand.
   *
   * @default ""
   */
  domain?: string
  /**
   * The tagline of the brand.
   *
   * @default ""
   */
  tagline?: string
  /**
   * The logo of the brand.
   */
  logo?: BrandLogoOptions
}

export interface RoutesOptions {
  /**
   * Path to the privacy policy page.
   *
   * @default "/privacy"
   */
  privacy?: string
  /**
   * Path to the terms of service page.
   *
   * @default "/terms"
   */
  terms?: string
}

export interface AnnouncementOptions {
  show?: boolean
  message?: string
  /**
   * Text for the announcement chip.
   */
  chipText?: string
  /**
   * Color for the announcement chip.
   *
   * @default ""
   */
  chipColor?: string
  buttonText?: string
  buttonUrl?: string
  include?: string[]
  exclude?: string[]
}

export interface NavigationOptions {
  primary?: NavigationItem[]
  secondary?: Link[]
  altPrimary?: TitledLinks[]
  altSecondary?: Link[]
}

export interface CreatorOptions {
  /**
   * The name of the creator.
   *
   * @default ""
   */
  name?: string
  /**
   * The URL for the creator link (absolute, relative, or protocol URL).
   *
   * @default ""
   */
  url?: string
}

export interface CreditsOptions {
  creator?: CreatorOptions
  prependText?: string
  appendText?: string
  showPoweredBy?: boolean
}

export interface EmailOptions {
  general?: string
  support?: string
}

/**
 * Input options accepted in `nuxt.config.ts` (`nuxtifyCore`).
 */
export interface ModuleOptions {
  /**
   * Verbose logging
   */
  verboseLogs?: boolean

  /**
   * Brand options
   */
  brand?: BrandOptions

  /**
   * Routes options
   */
  routes?: RoutesOptions

  /**
   * Announcement options
   */
  announcement?: AnnouncementOptions

  /**
   * Navigation options
   */
  navigation?: NavigationOptions

  /**
   * Credits options
   */
  credits?: CreditsOptions

  /**
   * Email options
   */
  email?: EmailOptions
}

/**
 * Resolved runtime brand shape (matches `defaults.brand` merged via `defu`).
 */
export interface ResolvedBrandConfig extends Required<Omit<BrandOptions, 'logo'>> {
  /**
   * The logo of the brand.
   */
  logo: Required<BrandLogoOptions>
}

/**
 * Resolved runtime credits shape (matches `defaults.credits` merged via `defu`).
 */
export interface ResolvedCreditsConfig extends Required<Omit<CreditsOptions, 'creator'>> {
  creator: Required<CreatorOptions>
}
