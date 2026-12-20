<script setup lang="ts">
import DiscordMockup from './DiscordMockup.vue'
import HeroCat from './HeroCat.vue'
import Mark from './Mark.vue'
import { site } from '../site.config.ts'
import { pages, sections } from '../sections.ts'
import { useLanding } from './locales/index.ts'

// All copy lives in ./locales/{en,id,zh}.ts, one shape for three
// languages, so a section can't quietly exist in English only. This
// component owns layout and icons; links are stored unprefixed there
// and get the locale here.
const { locale, t, l, h } = useLanding()

const icons = [
  "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"m14.72 8.79-4.29 4.3-1.65-1.65a1 1 0 1 0-1.41 1.41l2.35 2.36a1 1 0 0 0 1.41 0l5-5a1.002 1.002 0 1 0-1.41-1.42ZM12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 18a8 8 0 1 1 0-16.001A8 8 0 0 1 12 20Z\"/></svg>",
  "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M22 7.24a1 1 0 0 0-.29-.71l-4.24-4.24a1 1 0 0 0-1.1-.22 1 1 0 0 0-.32.22l-2.83 2.83L2.29 16.05a1 1 0 0 0-.29.71V21a1 1 0 0 0 1 1h4.24a1 1 0 0 0 .76-.29l10.87-10.93L21.71 8c.1-.1.17-.2.22-.33a1 1 0 0 0 0-.24v-.14l.07-.05ZM6.83 20H4v-2.83l9.93-9.93 2.83 2.83L6.83 20ZM18.17 8.66l-2.83-2.83 1.42-1.41 2.82 2.82-1.41 1.42Z\"/></svg>",
  "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M21.17 2.06A13.1 13.1 0 0 0 19 1.87a12.94 12.94 0 0 0-7 2.05 12.94 12.94 0 0 0-7-2 13.1 13.1 0 0 0-2.17.19 1 1 0 0 0-.83 1v12a1 1 0 0 0 1.17 1 10.9 10.9 0 0 1 8.25 1.91l.12.07h.11a.91.91 0 0 0 .7 0h.11l.12-.07A10.899 10.899 0 0 1 20.83 16 1 1 0 0 0 22 15V3a1 1 0 0 0-.83-.94ZM11 15.35a12.87 12.87 0 0 0-6-1.48H4v-10c.333-.02.667-.02 1 0a10.86 10.86 0 0 1 6 1.8v9.68Zm9-1.44h-1a12.87 12.87 0 0 0-6 1.48V5.67a10.86 10.86 0 0 1 6-1.8c.333-.02.667-.02 1 0v10.04Zm1.17 4.15a13.098 13.098 0 0 0-2.17-.19 12.94 12.94 0 0 0-7 2.05 12.94 12.94 0 0 0-7-2.05c-.727.003-1.453.066-2.17.19A1 1 0 0 0 2 19.21a1 1 0 0 0 1.17.79 10.9 10.9 0 0 1 8.25 1.91 1 1 0 0 0 1.16 0A10.9 10.9 0 0 1 20.83 20a1 1 0 0 0 1.17-.79 1 1 0 0 0-.83-1.15Z\"/></svg>",
  "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M15.1 12.6 13 11.4V7a1 1 0 0 0-2 0v5a1 1 0 0 0 .5.9l2.6 1.5a1 1 0 1 0 1-1.8M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2m0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8\"/></svg>",
  "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M22 9.67a1 1 0 0 0-.86-.67l-5.69-.83L12.9 3a1 1 0 0 0-1.8 0L8.55 8.16 2.86 9a1 1 0 0 0-.81.68 1 1 0 0 0 .25 1l4.13 4-1 5.68a1 1 0 0 0 1.45 1.07L12 18.76l5.1 2.68c.14.08.3.12.46.12a1 1 0 0 0 .99-1.19l-1-5.68 4.13-4A1 1 0 0 0 22 9.67Zm-6.15 4a1 1 0 0 0-.29.89l.72 4.19-3.76-2a1 1 0 0 0-.94 0l-3.76 2 .72-4.19a1 1 0 0 0-.29-.89l-3-3 4.21-.61a1 1 0 0 0 .76-.55L12 5.7l1.88 3.82a1 1 0 0 0 .76.55l4.21.61-3 2.99Z\"/></svg>",
  "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M12 13a1.5 1.5 0 0 0-1 2.6V17a1 1 0 0 0 2 0v-1.4a1.5 1.5 0 0 0-1-2.6m5-4V7A5 5 0 0 0 7 7v2a3 3 0 0 0-3 3v7a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-7a3 3 0 0 0-3-3M9 7a3 3 0 0 1 6 0v2H9Zm9 12a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1Z\"/></svg>",
]

// Footer columns: the first three sections, then reference and legal
// together, exactly as the English footer always grouped them.
const footerColumns = [
  { section: 0, keys: ['invite', 'permissions', 'firstSetup'] },
  { section: 1, keys: ['automod', 'manual', 'modlog'] },
  { section: 2, keys: ['lookup', 'seasons', 'discovery', 'watchlist', 'quiz'] },
  { section: 3, keys: ['commands', 'privacy', 'terms'] },
] as const
</script>

<template>
<div class="v-home">
<section class="v-hero">
	<div class="v-hero__copy">
		<p class="v-eyebrow v-hero__eyebrow">{{ t.hero.eyebrow }}</p>
		<h1 id="_top">
			<span class="v-hero__line v-hero__line--chili">{{ t.hero.line1 }}</span>
			<span class="v-hero__line">{{ t.hero.line2 }}</span>
		</h1>
		<p class="v-hero__sub">{{ t.hero.sub }}</p>
		<div class="v-hero__actions">
			<a :href="l('/getting-started/invite')" class="v-btn v-btn--primary">{{ t.hero.primary }} <span aria-hidden="true">→</span></a>
			<a :href="l('/moderation/automod')" class="v-btn v-btn--outline">{{ t.hero.secondary }}</a>
		</div>
		<p class="v-hero__note"><span aria-hidden="true">//</span> {{ t.hero.note }}</p>
	</div>
	<HeroCat class="v-hero__cat" />
	<figure class="v-hero__banner">
		<picture>
			<source media="(max-width: 63.99rem)" srcset="/rawnen-warung-mobile.svg" width="768" height="512" />
			<img src="/rawnen-warung-hero.svg" width="1328" height="512" fetchpriority="high" :alt="t.hero.alt" />
		</picture>
	</figure>
</section>
<div class="v-landing">

	<div class="v-stats">
		<div v-for="s in t.stats" :key="s.value" class="v-stat">
			<p class="v-stat__value">{{ s.value }}<span v-if="'suffix' in s">{{ s.suffix }}</span></p>
			<p class="v-stat__label">{{ s.label }}</p>
		</div>
	</div>

	<section class="v-section">
		<div class="v-section__head">
			<p class="v-eyebrow">{{ t.temperament.eyebrow }}</p>
			<h2 id="one-rule-explains-most-of-the-rest">{{ t.temperament.h2 }}</h2>
			<p class="v-section__sub">{{ t.temperament.sub }}</p>
		</div>
		<div class="v-principles">
			<div v-for="pr in t.temperament.principles" :key="pr.label" class="v-principle">
				<p class="v-principle__label">{{ pr.label }}</p>
				<p v-html="h(pr.html)"></p>
			</div>
		</div>
		<DiscordMockup />
	</section>

	<section class="v-section">
		<div class="v-section__head v-section__head--center">
			<p class="v-eyebrow">{{ t.features.eyebrow }}</p>
			<h2 id="two-jobs-one-set-of-manners">{{ t.features.h2 }}</h2>
			<p class="v-section__sub">{{ t.features.sub }}</p>
		</div>
		<div class="v-cards">
			<article v-for="(c, i) in t.features.cards" :key="c.h3" class="v-card" :class="c.cls">
				<div class="v-card__icon" v-html="icons[i]"></div>
				<p class="v-eyebrow">{{ c.eyebrow }}</p>
				<h3>{{ c.h3 }}</h3>
				<p v-html="h(c.p)"></p>
				<div v-if="'codes' in c && c.codes" class="v-codes"><code v-for="code in c.codes" :key="code">{{ code }}</code></div>
				<ul v-if="c.items.length"><li v-for="item in c.items" :key="item" v-html="h(item)"></li></ul>
				<a class="v-card__link" :href="l(c.link)">{{ c.linkText }} <span>→</span></a>
			</article>
		</div>
	</section>

	<section class="v-section">
		<div class="v-section__head">
			<p class="v-eyebrow">{{ t.setup.eyebrow }}</p>
			<h2 id="setup-is-short-the-order-matters-a-little">{{ t.setup.h2 }}</h2>
			<p class="v-section__sub">{{ t.setup.sub }}</p>
		</div>
		<div class="v-steps">
			<div v-for="(s, i) in t.setup.steps" :key="s.h3" class="v-step">
				<p class="v-step__num">0{{ i + 1 }}</p>
				<h3>{{ s.h3 }}</h3>
				<p v-html="h(s.html)"></p>
				<p v-if="'cmd' in s && s.cmd" class="v-step__cmd">{{ s.cmd }}</p>
			</div>
		</div>
	</section>

	<section class="v-section">
		<div class="v-section__head">
			<p class="v-eyebrow">{{ t.next.eyebrow }}</p>
			<h2 id="start-from-the-question-you-have">{{ t.next.h2 }}</h2>
		</div>
		<div class="v-rows">
			<a v-for="r in t.next.rows" :key="r.q" class="v-row" :href="l(r.link)">
				<p class="v-row__q">{{ r.q }}</p>
				<p class="v-row__a">{{ r.a }}</p>
				<span class="v-row__arrow">→</span>
			</a>
		</div>
	</section>

	<section class="v-section">
		<div class="v-unfinished">
			<p class="v-eyebrow">{{ t.unfinished.eyebrow }}</p>
			<h2 id="two-parts-of-these-docs-aren-t-finished">{{ t.unfinished.h2 }}</h2>
			<div class="v-unfinished__grid">
				<div v-for="i in t.unfinished.items" :key="i.h3">
					<h3>{{ i.h3 }}</h3>
					<p v-html="h(i.html)"></p>
				</div>
			</div>
		</div>
	</section>

	<section class="v-closing">
		<h2 id="start-with-the-modlog">{{ t.closing.before }}<span>{{ t.closing.accent }}</span></h2>
		<p>{{ t.closing.p }}</p>
		<div class="v-closing__actions">
			<a class="v-btn v-btn--primary" :href="l('/getting-started/first-setup')">{{ t.closing.primary }} <span aria-hidden="true">→</span></a>
			<a class="v-btn v-btn--outline" :href="l('/moderation/modlog')">{{ t.closing.secondary }}</a>
		</div>
	</section>

	<footer class="v-footer">
		<div class="v-footer__grid">
			<div class="v-footer__brand">
				<Mark :size="44" />
				<p>{{ t.footer.brand }}</p>
			</div>
			<div v-for="(col, ci) in footerColumns" :key="col.section">
				<h3>{{ sections[col.section].label[locale] }}</h3>
				<ul>
					<li v-for="k in col.keys" :key="k"><a :href="l(pages[k].path)">{{ pages[k][locale] }}</a></li>
					<li v-if="ci === footerColumns.length - 1"><a :href="site.github">{{ t.footer.github }}</a></li>
				</ul>
			</div>
		</div>
		<div class="v-footer__legal">
			<p>{{ t.footer.credit }}</p>
			<p>{{ t.footer.status }}</p>
		</div>
	</footer>

</div>
</div>
</template>

<style scoped>
	/* Text on the left, the warung bleeding in from the right and fading
	   into the broth — the layout idea Akbar liked on lumenjs.org, with our
	   own scene. The art is a dedicated crop from the true pixel source
	   (dark street on the left for the fade to live in, then lanterns,
	   bowl, sleeping cat, steam, and a hint of the train), because the
	   panoramic banner would have lost the bowl to a taller slot. */
	.v-hero {
		position: relative;
		padding-block: clamp(2.5rem, 6vw, 4.5rem) 1rem;
	}

	/* Dot grid, kept to the text side so it doesn't fight the pixel art. */
	.v-hero::before {
		content: '';
		position: absolute;
		inset: -2rem 50% auto;
		width: 100vw;
		height: 40rem;
		transform: translateX(-50%);
		background-image: radial-gradient(
			circle,
			rgba(243, 229, 207, 0.13) 1px,
			transparent 1px
		);
		background-size: 26px 26px;
		-webkit-mask-image: radial-gradient(
			ellipse 55% 65% at 22% 0%,
			#000 25%,
			transparent 72%
		);
		mask-image: radial-gradient(ellipse 55% 65% at 22% 0%, #000 25%, transparent 72%);
		pointer-events: none;
	}

	.v-hero__copy {
		position: relative;
		z-index: 2;
		max-width: 40rem;
	}

	.v-hero__eyebrow {
		margin: 0 0 1.5rem;
		color: #ffb08a;
	}

	h1 {
		font-family: var(--v-mono);
		font-size: clamp(1.875rem, 1.2rem + 2.2vw, 2.875rem);
		font-weight: 700;
		letter-spacing: -0.035em;
		line-height: 1.14;
		color: #f3dfb8;
		margin: 0;
	}

	.v-hero__line {
		display: block;
	}

	.v-hero__line--chili {
		color: #ff8a5c;
	}

	.v-hero__sub {
		margin: 1.75rem 0 0;
		max-width: 33rem;
		font-size: clamp(1rem, 0.95rem + 0.3vw, 1.125rem);
		line-height: 1.7;
		color: #cdb59a;
	}

	.v-hero__actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
		margin-top: 2.25rem;
	}

	.v-hero__note {
		margin: 1.5rem 0 0;
		font-family: var(--v-mono);
		font-size: 0.75rem;
		letter-spacing: 0.02em;
		color: #9a9186;
	}

	.v-hero__note span {
		color: #ff8a5c;
	}

	/* The mask does the whole transition: a long left fade where the scene
	   meets the copy, plus top and bottom fades, intersected so no edge of
	   the rectangle survives. The left fade is wide on purpose — it ends
	   around the lanterns, which keeps the headline on plain broth while
	   the bowl and cat stay fully lit. */
	.v-hero__banner {
		margin: 2.5rem 0 0;
	}

	/* The cat sits at the seam, to the right of the buttons where the
	   banner's fade has already dissolved into street. That's the one spot
	   in the hero that belongs to neither the copy nor the scene, so he
	   doesn't cover the bowl, the sleeping cat, or a single word — he's
	   standing in the road in front of his own warung. */
	.v-hero__cat {
		position: relative;
		z-index: 3;
		width: 9rem;
	}

	.v-hero__banner img {
		display: block;
		width: 100%;
		height: auto;
		image-rendering: pixelated;
	}

	@media (min-width: 64rem) {
		.v-hero {
			display: flex;
			align-items: center;
			min-height: 33rem;
			padding-block: 3rem 1rem;
		}

		.v-hero__banner {
			position: absolute;
			z-index: 1;
			top: 50%;
			/* Bleed past the column to the viewport edge, then a little
			   further, so the train leaves the frame instead of ending in it. */
			right: calc(50% - 50vw - 8rem);
			transform: translateY(-50%);
			width: min(66rem, 74vw);
			margin: 0;
			pointer-events: none;
		}

		.v-hero__banner img {
			-webkit-mask-image:
				linear-gradient(to right, transparent 4%, rgba(0,0,0,.55) 30%, #000 48%),
				linear-gradient(to bottom, transparent 0%, #000 20%, #000 80%, transparent 100%);
			-webkit-mask-composite: source-in;
			mask-image:
				linear-gradient(to right, transparent 4%, rgba(0,0,0,.55) 30%, #000 48%),
				linear-gradient(to bottom, transparent 0%, #000 20%, #000 80%, transparent 100%);
			mask-composite: intersect;
		}

		.v-hero__cat {
			position: absolute;
			left: 30rem;
			bottom: -0.5rem;
			width: 13.75rem;
		}

		/* A soft broth scrim behind the copy, in case a lantern glow ever
		   reaches the text on an in-between width. */
		.v-hero__copy::before {
			content: '';
			position: absolute;
			inset: -3rem -6rem -3rem -3rem;
			z-index: -1;
			background: radial-gradient(
				ellipse 75% 80% at 32% 50%,
				rgba(23, 16, 13, 0.55) 40%,
				transparent 78%
			);
			pointer-events: none;
		}
	}

	@media (min-width: 64rem) and (max-width: 76rem) {
		.v-hero__cat {
			left: 28.5rem;
			width: 10.75rem;
		}
	}

	@media (max-width: 63.99rem) {
		/* No seam to sit at once the hero stacks, so he perches on the top
		   edge of the warung instead, overlapping the fade. */
		.v-hero__cat {
			width: 8.5rem;
			margin: 0.75rem 0.25rem -4.25rem auto;
		}

		/* Stacked: copy first, then the warung full-bleed with its top and
		   bottom dissolving into the page. */
		.v-hero__banner {
			width: 100vw;
			margin-inline: calc(50% - 50vw);
		}

		.v-hero__banner img {
			-webkit-mask-image: linear-gradient(
				to bottom,
				transparent 0%,
				#000 16%,
				#000 82%,
				transparent 100%
			);
			mask-image: linear-gradient(
				to bottom,
				transparent 0%,
				#000 16%,
				#000 82%,
				transparent 100%
			);
		}
	}
</style>
