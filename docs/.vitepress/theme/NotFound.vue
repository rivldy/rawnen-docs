<script setup>
import { useLanding } from './locales/index.ts'
const { t, l } = useLanding()
</script>

<template>
  <section class="v-404">
    <p class="v-eyebrow">404</p>
    <h1 id="_top">{{ t.notFound.h1 }}</h1>
    <p class="v-404__sub">{{ t.notFound.sub }}</p>
    <div class="v-404__actions">
      <a :href="l('/')" class="v-btn v-btn--primary">{{ t.notFound.home }}</a>
      <a :href="l('/getting-started/invite')" class="v-btn v-btn--outline v-btn--docs">{{ t.notFound.start }}</a>
    </div>
  </section>
</template>

<style scoped>
.v-404 {
  max-width: 40rem;
  margin: 0 auto;
  padding: clamp(4rem, 12vw, 8rem) 1.5rem;
  text-align: center;
}
.v-404 h1 {
  font-family: var(--v-mono);
  font-weight: 700;
  letter-spacing: -0.035em;
  line-height: 1.12;
  color: var(--sl-color-white);
  font-size: clamp(2rem, 1.5rem + 2.4vw, 3.25rem);
  margin: 1.25rem 0 0;
}
.v-404__sub {
  margin: 1.5rem auto 0;
  line-height: 1.75;
  color: var(--sl-color-gray-3);
}
.v-404__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;
  margin-top: 2.25rem;
}
/* Slightly quieter than the homepage outline button. */
.v-btn--docs {
  border-color: var(--sl-color-gray-5);
  color: var(--sl-color-white);
}
.v-btn--docs:hover {
  border-color: var(--sl-color-accent);
  color: var(--sl-color-white);
}
</style>
