import { computed } from 'vue'
import { useRoute } from 'vitepress'
import { localeFor, localePrefix } from '../../sections.ts'
import { en } from './en'
import { id } from './id'
import { zh } from './zh'

export const landingStrings = { en, id, zh }

/** Landing strings and link prefix for the locale in the current URL. */
export function useLanding() {
  const route = useRoute()
  const locale = computed(() => localeFor(route.path))
  const t = computed(() => landingStrings[locale.value])
  const p = computed(() => localePrefix[locale.value])
  /** Prefix an unprefixed internal path, or fill {p} in an HTML string. */
  const l = (path: string) => `${p.value}${path}`
  const h = (html: string) => html.replaceAll('{p}', p.value)
  return { locale, t, p, l, h }
}
