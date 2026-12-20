<template>
  <section class="v-404">
    <p class="v-eyebrow">404</p>
    <h1 id="_top">Nothing's written down here.</h1>
    <p class="v-404__sub">Page not found. The section tabs above still work.</p>
    <div class="v-404__actions">
      <a href="/" class="v-btn v-btn--primary">Back to the homepage</a>
      <a href="/getting-started/invite" class="v-btn v-btn--outline v-btn--docs">Getting started</a>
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
/* The outline button is tuned for the dark homepage; on a docs page it
   has to follow the theme instead. */
.v-btn--docs {
  border-color: var(--sl-color-gray-5);
  color: var(--sl-color-white);
}
.v-btn--docs:hover {
  border-color: var(--sl-color-accent);
  color: var(--sl-color-white);
}
</style>
