import { defineConfig } from 'vitepress'
import { site } from './site.config.ts'
import { localePrefix, pages, sections, type Locale, type PageKey } from './sections.ts'
import { en } from './theme/locales/en.ts'
import { id } from './theme/locales/id.ts'
import { zh } from './theme/locales/zh.ts'
import { languageScript } from './language.ts'

// VitePress on Node and pnpm, ported from Astro Starlight. The reason is mundane and
// worth recording: Starlight's search is Pagefind, Pagefind ships a native
// binary, and that binary dies with an illegal instruction on the CPU this
// site gets built on locally. VitePress's local search is MiniSearch in
// plain JavaScript, so the search index no longer depends on how new the
// build machine is. See the README for what native binaries are still in
// the tree (esbuild, Rollup) and what they need.

const landing = { en, id, zh }

const ui = {
  en: {
    description: 'Documentation for Rawnen, a Discord bot for server moderation and anime & manga.',
    outline: 'On this page', prev: 'Previous', next: 'Next', menu: 'Menu',
    returnToTop: 'Return to top', langMenu: 'Change language', skip: 'Skip to content',
    search: { button: { buttonText: 'Search', buttonAriaLabel: 'Search' },
      modal: { displayDetails: 'Display detailed list', resetButtonTitle: 'Reset search',
        backButtonTitle: 'Close search', noResultsText: 'No results for',
        footer: { selectText: 'to select', navigateText: 'to navigate', closeText: 'to close' } } },
  },
  id: {
    description: 'Dokumentasi Rawnen, bot Discord untuk moderasi server dan anime & manga.',
    outline: 'Di halaman ini', prev: 'Sebelumnya', next: 'Berikutnya', menu: 'Menu',
    returnToTop: 'Kembali ke atas', langMenu: 'Ganti bahasa', skip: 'Lewati ke isi',
    search: { button: { buttonText: 'Cari', buttonAriaLabel: 'Cari' },
      modal: { displayDetails: 'Tampilkan daftar rinci', resetButtonTitle: 'Ulang pencarian',
        backButtonTitle: 'Tutup pencarian', noResultsText: 'Tidak ada hasil untuk',
        footer: { selectText: 'untuk memilih', navigateText: 'untuk berpindah', closeText: 'untuk menutup' } } },
  },
  zh: {
    description: 'Rawnen 文档：一个负责服务器管理与动画、漫画的 Discord 机器人。',
    outline: '本页内容', prev: '上一页', next: '下一页', menu: '菜单',
    returnToTop: '返回顶部', langMenu: '切换语言', skip: '跳到内容',
    search: { button: { buttonText: '搜索', buttonAriaLabel: '搜索' },
      modal: { displayDetails: '显示详细列表', resetButtonTitle: '重置搜索',
        backButtonTitle: '关闭搜索', noResultsText: '没有找到',
        footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' } } },
  },
} as const

const sidebarKeys: PageKey[][] = [
  ['invite', 'permissions', 'firstSetup'],
  ['automod', 'manual', 'modlog'],
  ['lookup', 'seasons', 'discovery', 'watchlist', 'quiz', 'explicit'],
  ['commands'],
  ['privacy', 'terms'],
]

function themeConfig(locale: Locale) {
  const t = ui[locale]
  const p = localePrefix[locale]
  return {
    siteTitle: 'Rawnen',
    // No top nav menu: the section tabs under the header do that job, and
    // two navigations saying the same thing would just crowd the search.
    nav: [],
    socialLinks: [{ icon: 'github' as const, link: site.github, ariaLabel: 'GitHub' }],
    outline: { level: [2, 3] as [number, number], label: t.outline },
    docFooter: { prev: t.prev, next: t.next },
    sidebarMenuLabel: t.menu,
    returnToTopLabel: t.returnToTop,
    langMenuLabel: t.langMenu,
    skipToContentLabel: t.skip,
    // Explicit rather than generated, in the order the old site's
    // `sidebar.order` frontmatter produced.
    sidebar: sections.map((section, i) => ({
      text: section.label[locale],
      collapsed: false,
      items: sidebarKeys[i].map((key) => ({ text: pages[key][locale], link: p + pages[key].path })),
    })),
  }
}

/**
 * Searchable text for a landing page, straight from its string dictionary,
 * so the index can't drift from what's on screen. Headings carry the same
 * anchor ids the component renders, in every language.
 */
function landingHtml(locale: Locale) {
  const t = landing[locale]
  const esc = (s: string) => s.replace(/<[^>]+>/g, ' ')
  const head = (id: string, text: string) =>
    `<h2>${esc(text)}<a href="#${id}" aria-hidden="true"></a></h2>`
  const para = (s: string) => `<p>${esc(s)}</p>`
  return [
    `<h1>${esc(t.hero.line1)} ${esc(t.hero.line2)}<a href="#_top" aria-hidden="true"></a></h1>`,
    para(t.hero.sub),
    ...t.stats.map((s) => para(`${s.value} ${s.label}`)),
    head('one-rule-explains-most-of-the-rest', t.temperament.h2),
    para(t.temperament.sub),
    ...t.temperament.principles.map((pr) => para(pr.html)),
    head('two-jobs-one-set-of-manners', t.features.h2),
    para(t.features.sub),
    ...t.features.cards.flatMap((c) => [para(`${c.eyebrow}. ${c.h3}`), para(c.p), ...c.items.map(para)]),
    head('setup-is-short-the-order-matters-a-little', t.setup.h2),
    para(t.setup.sub),
    ...t.setup.steps.map((s) => para(`${s.h3}. ${esc(s.html)}`)),
    head('start-from-the-question-you-have', t.next.h2),
    ...t.next.rows.map((r) => para(`${r.q} ${r.a}`)),
    head('two-parts-of-these-docs-aren-t-finished', t.unfinished.h2),
    ...t.unfinished.items.map((i) => para(`${i.h3}. ${esc(i.html)}`)),
    head('start-with-the-modlog', t.closing.before + t.closing.accent),
    para(t.closing.p),
  ].join('\n')
}

export default defineConfig({
  title: 'Rawnen',
  description: ui.en.description,
  lang: 'en-US',
  // One theme. The landing used to stay dark while the switch happily
  // flipped the docs behind it, which read as a broken toggle — so the
  // toggle is gone and dark is forced, stale localStorage included.
  appearance: 'force-dark',
  cleanUrls: true,
  ignoreDeadLinks: false,
  sitemap: { hostname: site.url },
  head: [
    // Before anything paints: first-time visitors land in their device's
    // language, and anyone who has chosen by hand is left alone.
    ['script', {}, languageScript],
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#17100d' }],
  ],
  markdown: { theme: 'vitesse-dark' },
  locales: {
    root: { label: 'English', lang: 'en-US', description: ui.en.description, themeConfig: themeConfig('en') },
    id: { label: 'Bahasa Indonesia', lang: 'id-ID', link: '/id/', description: ui.id.description, themeConfig: themeConfig('id') },
    zh: { label: '简体中文', lang: 'zh-CN', link: '/zh/', description: ui.zh.description, themeConfig: themeConfig('zh') },
  },
  themeConfig: {
    search: {
      provider: 'local',
      options: {
        detailedView: 'auto',
        // The homepage is a Vue component, and local search only sees
        // Markdown — without this, the landing pages wouldn't be indexed.
        _render(src, env, md) {
          if (env.relativePath === 'index.md') return landingHtml('en')
          if (env.relativePath === 'id/index.md') return landingHtml('id')
          if (env.relativePath === 'zh/index.md') return landingHtml('zh')
          return md.render(src, env)
        },
        locales: {
          root: { translations: ui.en.search },
          id: { translations: ui.id.search },
          zh: { translations: ui.zh.search },
        },
        miniSearch: {
          options: {
            // MiniSearch splits on spaces by default, which makes a whole
            // Chinese sentence one token. Intl.Segmenter is in Node and
            // every modern browser, so Mandarin search works without a
            // new dependency. Self-contained on purpose: VitePress
            // serializes this function into the client.
            tokenize: (text: string) => {
              const seg = new (Intl as any).Segmenter('zh', { granularity: 'word' })
              return [...seg.segment(text.toLowerCase())]
                .filter((x: any) => x.isWordLike)
                .map((x: any) => x.segment)
            },
          },
          searchOptions: { fuzzy: 0.2, prefix: true, boost: { title: 4, text: 2, titles: 1 } },
        },
      },
    },
  },
})
