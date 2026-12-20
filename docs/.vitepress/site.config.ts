/**
 * The one place to change when the new repository and Cloudflare project
 * exist. Everything that needs an absolute URL or a repo link reads from
 * here — the sitemap, the GitHub icon in the header, the landing footer.
 *
 * Neither the repository nor the Cloudflare project exists yet, so these
 * are the intended addresses, not a claim that this tree is deployed.
 */
export const site = {
  /** Production origin, no trailing slash. */
  url: 'https://rawnen-docs.pages.dev',
  /** Repository the "Docs on GitHub" links point at. */
  github: 'https://github.com/rivldy/rawnen-docs',
} as const
