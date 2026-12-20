<script setup>
/**
 * The header's second row: one tab per documentation section.
 *
 * VitePress doesn't have a slot below the nav bar, so this renders into
 * `nav-bar-content-after` and positions itself across the bottom of the
 * bar. `--vp-nav-height` in custom.css already accounts for both rows,
 * which is what keeps the sidebar, the outline, and the mobile local nav
 * starting below the tabs instead of underneath them.
 */
import { computed } from 'vue'
import { useRoute } from 'vitepress'
import { sections, sectionFor } from '../sections.ts'

const route = useRoute()
const active = computed(() => sectionFor(route.path))
</script>

<template>
  <nav class="v-tabs" aria-label="Documentation sections">
    <ul>
      <li v-for="section in sections" :key="section.slug">
        <a
          :href="section.href"
          :aria-current="section.slug === active?.slug ? 'true' : undefined"
          :class="{ 'is-active': section.slug === active?.slug }"
        >{{ section.label }}</a>
      </li>
    </ul>
  </nav>
</template>

<style scoped>
/* On a phone the tabs scroll sideways rather than wrapping or
   disappearing — five sections don't fit in 390px, and hiding them would
   leave the sidebar as the only way across the docs. */
.v-tabs {
  position: absolute;
  inset-inline: 0;
  bottom: 0;
  height: var(--v-header-tabs);
  border-top: 1px solid var(--sl-color-hairline);
  overflow-x: auto;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
  background: var(--sl-color-bg-nav);
}

.v-tabs::-webkit-scrollbar {
  display: none;
}

.v-tabs ul {
  display: flex;
  align-items: stretch;
  gap: 0.25rem;
  height: 100%;
  margin: 0;
  padding-inline: 1rem;
  list-style: none;
  width: max-content;
  min-width: 100%;
}

@media (min-width: 768px) {
  .v-tabs ul { padding-inline: 1.25rem; }
}

.v-tabs li { display: flex; }

.v-tabs a {
  position: relative;
  display: flex;
  align-items: center;
  padding-inline: 0.75rem;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--sl-color-gray-3);
  text-decoration: none;
  white-space: nowrap;
  transition: color 0.15s ease;
}

.v-tabs a:hover { color: var(--sl-color-white); }

.v-tabs a.is-active {
  color: var(--sl-color-white);
  font-weight: 600;
}

.v-tabs a.is-active::after {
  content: '';
  position: absolute;
  inset-inline: 0.75rem;
  bottom: -1px;
  height: 2px;
  background: var(--v-chili);
  border-radius: 2px 2px 0 0;
}

.v-tabs a:focus-visible { outline-offset: -2px; }
</style>
