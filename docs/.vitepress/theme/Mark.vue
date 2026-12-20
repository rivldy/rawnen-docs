<script setup>
/**
 * The Rawnen mascot — the warung cat, for now. Akbar hasn't made the final
 * pick between the concepts, so this component is deliberately the only
 * place that names the logo files: swapping the mascot means replacing
 * the two SVGs in `docs/public/` (plus `favicon.svg`), and nothing else
 * in the theme has to know.
 *
 * Both variants render and CSS shows one, because the landing page forces
 * dark tokens without setting VitePress's `.dark` class. Keying the swap
 * off `.dark` alone would put the light logo on the dark hero, so the
 * landing rule below wins over both.
 */
defineProps({ size: { type: Number, default: 32 } })
</script>

<template>
  <span class="v-mark" aria-hidden="true">
    <img class="v-mark__light" src="/rawnen-logo-light.svg" :width="size" :height="size" alt="" />
    <img class="v-mark__dark" src="/rawnen-logo-dark.svg" :width="size" :height="size" alt="" />
  </span>
</template>

<style>
.v-mark { display: inline-flex; flex: none; line-height: 0; }
.v-mark img { display: block; }
.v-mark img.v-mark__dark { display: none; }
.dark .v-mark img.v-mark__dark { display: block; }
.dark .v-mark img.v-mark__light { display: none; }
:root:has(.v-landing) .v-mark img.v-mark__dark { display: block; }
:root:has(.v-landing) .v-mark img.v-mark__light { display: none; }
</style>
