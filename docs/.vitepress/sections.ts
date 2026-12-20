/**
 * The documentation's top-level sections, in sidebar order.
 *
 * The sidebar itself lives in `config.ts`; this list exists for the things
 * it can't do — the header's section tabs and the eyebrow above each page
 * title. `href` is where the tab lands, which is the first page of the
 * section rather than a section index, because there aren't any.
 *
 * English sits at the root and the translations carry a path prefix, so
 * every href here is stored unprefixed and callers add the locale.
 */
export type Locale = 'en' | 'id' | 'zh'

export const localePrefix: Record<Locale, string> = { en: '', id: '/id', zh: '/zh' }

export function localeFor(pathname: string): Locale {
  const first = pathname.split('/').filter(Boolean)[0]
  return first === 'id' || first === 'zh' ? first : 'en'
}

export const sections = [
  { slug: 'getting-started', href: '/getting-started/invite',
    label: { en: 'Getting Started', id: 'Memulai', zh: '快速开始' } },
  { slug: 'moderation', href: '/moderation/automod',
    label: { en: 'Moderation', id: 'Moderasi', zh: '服务器管理' } },
  { slug: 'anime-manga', href: '/anime-manga/lookup',
    label: { en: 'Anime & Manga', id: 'Anime & Manga', zh: '动画与漫画' } },
  { slug: 'reference', href: '/reference/commands',
    label: { en: 'Command Reference', id: 'Referensi Command', zh: '命令参考' } },
  { slug: 'legal', href: '/legal/privacy',
    label: { en: 'Legal', id: 'Hukum', zh: '法律' } },
] as const

/** Which section a pathname belongs to, if any, ignoring its locale. */
export function sectionFor(pathname: string) {
  const parts = pathname.split('/').filter(Boolean)
  if (parts[0] === 'id' || parts[0] === 'zh') parts.shift()
  return sections.find((section) => section.slug === parts[0])
}

/** Sidebar and footer page names, once, so the two can't drift apart. */
export const pages = {
  invite: { path: '/getting-started/invite', en: 'Invite the bot', id: 'Undang botnya', zh: '邀请机器人' },
  permissions: { path: '/getting-started/permissions', en: 'Permissions', id: 'Izin', zh: '权限' },
  firstSetup: { path: '/getting-started/first-setup', en: 'First setup', id: 'Penyiapan pertama', zh: '首次设置' },
  automod: { path: '/moderation/automod', en: 'Automod', id: 'Automod', zh: 'Automod' },
  manual: { path: '/moderation/manual-moderation', en: 'Manual moderation', id: 'Moderasi manual', zh: '手动管理' },
  modlog: { path: '/moderation/modlog', en: 'The modlog', id: 'Modlog', zh: 'Modlog' },
  lookup: { path: '/anime-manga/lookup', en: 'Lookup and search', id: 'Pencarian', zh: '查询与搜索' },
  seasons: { path: '/anime-manga/seasons-schedule', en: 'Seasons and schedule', id: 'Musim dan jadwal', zh: '季度与放送表' },
  discovery: { path: '/anime-manga/discovery', en: 'Discovery', id: 'Jelajahi', zh: '发现' },
  watchlist: { path: '/anime-manga/watchlist-and-alerts', en: 'Watchlists and alerts', id: 'Watchlist dan notifikasi', zh: '追番列表与提醒' },
  quiz: { path: '/anime-manga/quiz-versus', en: 'Quiz and versus', id: 'Kuis dan versus', zh: '动漫答题与对决投票' },
  explicit: { path: '/anime-manga/explicit-content', en: 'Explicit content and sharing', id: 'Konten eksplisit dan cara membagikannya', zh: '成人内容与分享' },
  commands: { path: '/reference/commands', en: 'Command reference', id: 'Referensi command', zh: '命令参考' },
  privacy: { path: '/legal/privacy', en: 'Privacy Policy', id: 'Kebijakan Privasi', zh: '隐私政策' },
  terms: { path: '/legal/terms', en: 'Terms of Service', id: 'Ketentuan Layanan', zh: '服务条款' },
} as const

export type PageKey = keyof typeof pages
