<script setup>
/**
 * The Rawnen mascot — the warung cat, for now. Akbar hasn't made the final
 * pick between the concepts, so this component is deliberately the only
 * place that names the logo files: swapping the mascot means replacing
 * the SVG in `docs/public/` (plus `favicon.svg`), and nothing else
 * in the theme has to know.
 *
 * The site has one theme, dark, so there's one variant.
 */
defineProps({ size: { type: Number, default: 32 } })
</script>

<template>
  <span class="v-mark" aria-hidden="true">
    <img class="v-mark__dark" src="/rawnen-logo-dark.svg" :width="size" :height="size" alt="" />
  </span>
</template>

<style>
.v-mark { display: inline-flex; flex: none; line-height: 0; }
.v-mark img { display: block; }
</style>
