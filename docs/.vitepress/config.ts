import { readFileSync } from 'node:fs'
import { defineConfig } from 'vitepress'
import { site } from './site.config.ts'

// VitePress on Node and pnpm, ported from Astro Starlight. The reason is mundane and
// worth recording: Starlight's search is Pagefind, Pagefind ships a native
// binary, and that binary dies with an illegal instruction on the CPU this
// site gets built on locally. VitePress's local search is MiniSearch in
// plain JavaScript, so the search index no longer depends on how new the
// build machine is. See the README for what native binaries are still in
// the tree (esbuild, Rollup) and what they need.
export default defineConfig({
  title: 'Rawnen',
  description:
    'Documentation for Rawnen, a Discord bot for server moderation and anime & manga.',
  lang: 'en-US',
  cleanUrls: true,
  // A dead internal link should fail the build, not ship quietly.
  ignoreDeadLinks: false,
  sitemap: { hostname: site.url },
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#161412' }],
  ],
  markdown: {
    // Code blocks stay dark in both themes, the way the Starlight site had
    // them. Every block in these docs is a slash command someone is about
    // to type into Discord, and Discord is where they're headed, so a
    // light-mode inversion would only make the command look less like the
    // place it belongs.
    theme: 'vitesse-dark',
  },
  themeConfig: {
    // The mark and the DOCS label come from theme slots in Layout.vue.
    siteTitle: 'Rawnen',
    // No top nav menu: the section tabs under the header do that job, and
    // two navigations saying the same thing would just crowd the search.
    nav: [],
    socialLinks: [{ icon: 'github', link: site.github, ariaLabel: 'GitHub' }],
    search: {
      provider: 'local',
      options: {
        detailedView: 'auto',
        // The homepage is a Vue component, and local search only sees
        // Markdown — without this, the landing page simply wouldn't be
        // in the index. Feed the indexer the component's own template so
        // the searchable words can't drift from the visible ones.
        _render(src, env, md) {
          const html = md.render(src, env)
          if (env.relativePath !== 'index.md') return html
          const landing = readFileSync(new URL('./theme/Landing.vue', import.meta.url), 'utf8')
          const template = landing.match(/<template>([\s\S]*)<\/template>/)?.[1] ?? ''
          return template
            .replace(/<(DiscordMockup|Mark)\b[^>]*\/>/g, '')
            .replace(/\s:[a-z-]+="[^"]*"/g, '')
            .replace(/<svg[\s\S]*?<\/svg>/g, '')
            // The indexer splits pages on headings that carry an anchor
            // link, which Markdown adds and a Vue template doesn't.
            .replace(
              /<(h[123])(?:\s+id="([^"]+)")?[^>]*>([\s\S]*?)<\/\1>/g,
              (_m, tag, id, inner) =>
                `<${tag}>${inner}<a href="#${id ?? inner.replace(/<[^>]+>/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}" aria-hidden="true"></a></${tag}>`
            )
        },
        miniSearch: {
          searchOptions: { fuzzy: 0.2, prefix: true, boost: { title: 4, text: 2, titles: 1 } },
        },
      },
    },
    outline: { level: [2, 3], label: 'On this page' },
    docFooter: { prev: 'Previous', next: 'Next' },
    sidebarMenuLabel: 'Menu',
    returnToTopLabel: 'Return to top',
    darkModeSwitchLabel: 'Appearance',
    lightModeSwitchTitle: 'Switch to light theme',
    darkModeSwitchTitle: 'Switch to dark theme',
    // Explicit rather than generated, in the order the old site's
    // `sidebar.order` frontmatter produced.
    sidebar: [
      {
        text: 'Getting Started',
        collapsed: false,
        items: [
          { text: 'Invite the bot', link: '/getting-started/invite' },
          { text: 'Permissions', link: '/getting-started/permissions' },
          { text: 'First setup', link: '/getting-started/first-setup' },
        ],
      },
      {
        text: 'Moderation',
        collapsed: false,
        items: [
          { text: 'Automod', link: '/moderation/automod' },
          { text: 'Manual moderation', link: '/moderation/manual-moderation' },
          { text: 'The modlog', link: '/moderation/modlog' },
        ],
      },
      {
        text: 'Anime & Manga',
        collapsed: false,
        items: [
          { text: 'Lookup and search', link: '/anime-manga/lookup' },
          { text: 'Seasons and schedule', link: '/anime-manga/seasons-schedule' },
          { text: 'Discovery', link: '/anime-manga/discovery' },
          { text: 'Watchlists and alerts', link: '/anime-manga/watchlist-and-alerts' },
          { text: 'Quiz and versus', link: '/anime-manga/quiz-versus' },
          { text: 'Explicit content and sharing', link: '/anime-manga/explicit-content' },
        ],
      },
      {
        text: 'Command Reference',
        collapsed: false,
        items: [{ text: 'Command reference', link: '/reference/commands' }],
      },
      {
        text: 'Legal',
        collapsed: false,
        items: [
          { text: 'Privacy Policy', link: '/legal/privacy' },
          { text: 'Terms of Service', link: '/legal/terms' },
        ],
      },
    ],
  },
})
