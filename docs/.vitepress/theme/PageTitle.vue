<script setup>
/**
 * Page title with the two things the default theme leaves out: which
 * section you're in, and the page's own description as a lead paragraph.
 * The description already exists in every page's frontmatter for search
 * results, and it turns out to read well as an opening line too, so no
 * content had to change to get one.
 *
 * This is why the Markdown files have no `#` heading — the title lives in
 * frontmatter, here.
 */
import { computed } from 'vue'
import { useData, useRoute } from 'vitepress'
import { localeFor, sectionFor } from '../sections.ts'

const { frontmatter } = useData()
const route = useRoute()
const section = computed(() => sectionFor(route.path))
const locale = computed(() => localeFor(route.path))
</script>

<template>
  <div v-if="frontmatter.title" class="v-page-title">
    <p v-if="section" class="v-eyebrow">{{ section.label[locale] }}</p>
    <h1 id="_top">{{ frontmatter.title }}</h1>
    <p v-if="frontmatter.description" class="v-lead">{{ frontmatter.description }}</p>
  </div>
</template>

<style scoped>
.v-page-title { margin-top: 0.75rem; }
.v-page-title .v-eyebrow { margin: 0 0 0.875rem; }

h1 {
  font-family: var(--v-mono);
  font-size: clamp(2rem, 1.6rem + 1.6vw, 2.625rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.12;
  color: var(--sl-color-white);
  margin: 0;
  text-wrap: balance;
}

.v-lead {
  margin: 1rem 0 0;
  font-size: 1.125rem;
  line-height: 1.65;
  color: var(--sl-color-gray-3);
  max-width: 38rem;
}
</style>
