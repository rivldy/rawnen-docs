<script setup>
import DefaultTheme from 'vitepress/theme-without-fonts'
import Mark from './Mark.vue'
import SectionTabs from './SectionTabs.vue'
import PageTitle from './PageTitle.vue'
import NotFound from './NotFound.vue'

const { Layout } = DefaultTheme
</script>

<template>
  <Layout>
    <template #nav-bar-title-before>
      <Mark :size="36" class="v-brand__mark" />
    </template>
    <template #nav-bar-title-after>
      <span class="v-brand__docs">Docs</span>
    </template>
    <template #nav-bar-content-after>
      <SectionTabs />
    </template>
    <template #doc-before>
      <PageTitle />
    </template>
    <template #not-found>
      <NotFound />
    </template>
  </Layout>
</template>
