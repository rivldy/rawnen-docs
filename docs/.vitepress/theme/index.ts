import DefaultTheme from 'vitepress/theme-without-fonts'
import type { Theme } from 'vitepress'
import Layout from './Layout.vue'
import Landing from './Landing.vue'

// Fonts are self-hosted through Fontsource rather than fetched from Google
// at runtime, so a docs page makes no third-party requests. Both are
// variable fonts with unicode-range subsets, which means a reader
// downloads the Latin file and not the rest. `theme-without-fonts` is the
// other half of that: the default theme would otherwise ship Inter again.
import '@fontsource-variable/inter'
import '@fontsource-variable/jetbrains-mono'
import './custom.css'
import './landing.css'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('Landing', Landing)
  },
} satisfies Theme
