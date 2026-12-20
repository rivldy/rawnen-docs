<script setup>
import { onBeforeUnmount, ref } from 'vue'

/**
 * The warung cat, given a proper seat in the hero.
 *
 * This is the same softened-brows mascot as `docs/public/rawnen-logo-dark.svg`,
 * inlined instead of loaded as an image so the parts can move separately:
 * the hachimaki tails, the eyes, and the bowl in his paws each have their
 * own group. Everything here is CSS and SVG — Akbar's laptop just proved it
 * can build this site, and a mascot isn't a reason to test that again.
 *
 * At rest he bobs very slightly, blinks now and then, and the bowl steams.
 * Hovering (or tapping, since phones don't hover) gets one clear reaction:
 * a hop with squash and stretch, happy closed eyes, the bowl lifted toward
 * you as if he's offering it, tails fluttering, and a bigger puff of steam.
 *
 * He's decorative — the headline next to him already says everything — so
 * the whole thing is aria-hidden and never focusable. A tap still works
 * without creating a mystery button for a screen reader.
 */
const poked = ref(false)
let timer

function poke() {
	clearTimeout(timer)
	// Restart the hop even if he was already mid-reaction.
	poked.value = false
	requestAnimationFrame(() => {
		poked.value = true
		timer = setTimeout(() => (poked.value = false), 1100)
	})
}

onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
	<div
		class="v-cat"
		:class="{ 'v-cat--poked': poked }"
		aria-hidden="true"
		@click="poke"
	>
		<svg viewBox="-8 -14 256 262" focusable="false">
			<defs>
				<clipPath id="v-cat-head">
					<ellipse cx="118" cy="132" rx="82" ry="74" />
				</clipPath>
			</defs>

			<ellipse class="v-cat__shadow" cx="118" cy="240" rx="62" ry="7" />

			<g class="v-cat__body">
				<!-- Hachimaki tails, behind everything so they can flutter freely. -->
				<g class="v-cat__tails" fill="#D94F26" stroke="#201410" stroke-width="6" stroke-linejoin="round">
					<path d="M188 82 C216 70 224 86 232 72 C230 98 214 108 194 104Z" />
					<path d="M190 100 C214 104 218 122 230 118 C220 138 200 136 186 122Z" />
				</g>

				<g stroke="#201410" stroke-width="6" stroke-linejoin="round">
					<path d="M52 92 L44 30 L102 58Z" fill="#E99B1F" />
					<path d="M184 92 L192 30 L134 58Z" fill="#E99B1F" />
					<path d="M60 78 L57 48 L86 62Z" fill="#EE8CA5" />
					<path d="M176 78 L179 48 L150 62Z" fill="#EE8CA5" />
				</g>

				<ellipse cx="118" cy="132" rx="82" ry="74" fill="#F0AE4A" stroke="#201410" stroke-width="6" />
				<g clip-path="url(#v-cat-head)">
					<ellipse cx="118" cy="182" rx="52" ry="38" fill="#FBF4E6" />
					<path d="M38 140 h18" stroke="#C4741B" stroke-width="7" stroke-linecap="round" />
					<path d="M40 164 h18" stroke="#C4741B" stroke-width="7" stroke-linecap="round" />
					<path d="M198 140 h-18" stroke="#C4741B" stroke-width="7" stroke-linecap="round" />
					<path d="M196 164 h-18" stroke="#C4741B" stroke-width="7" stroke-linecap="round" />
				</g>
				<g clip-path="url(#v-cat-head)">
					<path d="M28 78 Q118 62 208 78 L208 112 Q118 96 28 112Z" fill="#D94F26" />
					<path d="M28 78 Q118 62 208 78 M28 112 Q118 96 208 112" fill="none" stroke="#201410" stroke-width="6" />
				</g>
				<circle cx="118" cy="88" r="17" fill="#FBF4E6" stroke="#201410" stroke-width="5" />
				<path d="M106 88 H130 C128 97 110 97 106 88Z" fill="#24304D" />
				<path d="M112 82 C110 78 114 76 112 72 M122 82 C120 78 124 76 122 72" stroke="#201410" stroke-width="3" fill="none" stroke-linecap="round" />

				<g class="v-cat__brows" stroke="#201410" stroke-width="5.5" stroke-linecap="round" fill="none">
					<path d="M74 130 Q88 122 102 129" />
					<path d="M134 129 Q148 122 162 130" />
				</g>

				<g class="v-cat__blush">
					<ellipse cx="70" cy="158" rx="11" ry="6" fill="#EE8CA5" />
					<ellipse cx="166" cy="158" rx="11" ry="6" fill="#EE8CA5" />
				</g>

				<g class="v-cat__eyes">
					<ellipse cx="88" cy="148" rx="7.5" ry="10" fill="#201410" />
					<circle cx="90.5" cy="144.5" r="2.6" fill="#FFF8EA" />
					<circle cx="86" cy="151" r="1.3" fill="#FFF8EA" />
					<ellipse cx="148" cy="148" rx="7.5" ry="10" fill="#201410" />
					<circle cx="150.5" cy="144.5" r="2.6" fill="#FFF8EA" />
					<circle cx="146" cy="151" r="1.3" fill="#FFF8EA" />
				</g>

				<!-- Happy closed eyes, swapped in for the reaction. -->
				<g class="v-cat__happy" stroke="#201410" stroke-width="6" stroke-linecap="round" fill="none">
					<path d="M76 152 Q88 140 100 152" />
					<path d="M136 152 Q148 140 160 152" />
				</g>

				<path d="M106 154 Q112 161 118 155 Q124 161 130 154" fill="none" stroke="#201410" stroke-width="4.5" stroke-linecap="round" />
				<path class="v-cat__mouth" d="M109 162 Q118 157 127 162 Q124 171 118 171 Q112 171 109 162Z" fill="#EE8CA5" stroke="#201410" stroke-width="3.5" stroke-linejoin="round" />

				<g stroke="#D8C3A5" stroke-width="3.5" stroke-linecap="round" opacity=".8">
					<path d="M58 162 L24 156 M60 176 L28 182 M178 162 L212 156 M176 176 L208 182" />
				</g>

				<!-- Steam off the bowl. Short on purpose: the banner already has
				     the big plume, and his chin is right there. -->
				<g class="v-cat__steam" fill="none" stroke="#FFDDB8" stroke-width="5.5" stroke-linecap="round">
					<path class="v-cat__wisp v-cat__wisp--1" d="M90 197 C83 188 96 184 89 172" />
					<path class="v-cat__wisp v-cat__wisp--2" d="M118 194 C112 186 124 182 118 172" />
					<path class="v-cat__wisp v-cat__wisp--3" d="M146 197 C139 188 152 184 147 172" />
				</g>

				<g class="v-cat__bowl">
					<path d="M78 202 H158 C154 224 140 234 118 234 C96 234 82 224 78 202Z" fill="#24304D" stroke="#201410" stroke-width="5" stroke-linejoin="round" />
					<ellipse cx="118" cy="202" rx="40" ry="8" fill="#241612" stroke="#201410" stroke-width="5" />
					<path d="M92 200 q8-8 16 0 q8-8 16 0 q8-8 14 0" fill="none" stroke="#E9C46A" stroke-width="5" stroke-linecap="round" />
					<circle cx="72" cy="210" r="11" fill="#F0AE4A" stroke="#201410" stroke-width="5" />
					<circle cx="164" cy="210" r="11" fill="#F0AE4A" stroke="#201410" stroke-width="5" />
				</g>
			</g>
		</svg>
	</div>
</template>

<style scoped>
	.v-cat {
		cursor: pointer;
		-webkit-tap-highlight-color: transparent;
		user-select: none;
	}

	.v-cat svg {
		display: block;
		width: 100%;
		height: auto;
		overflow: visible;
	}

	.v-cat__shadow {
		fill: rgba(0, 0, 0, 0.45);
		transform-box: fill-box;
		transform-origin: center;
	}

	.v-cat__body,
	.v-cat__tails,
	.v-cat__bowl,
	.v-cat__eyes,
	.v-cat__happy,
	.v-cat__brows,
	.v-cat__mouth,
	.v-cat__blush,
	.v-cat__wisp {
		transform-box: fill-box;
	}

	/* ---- at rest: a slow bob, an occasional blink, a steaming bowl ---- */

	.v-cat__body {
		transform-origin: 50% 100%;
		animation: v-cat-bob 4.5s ease-in-out infinite;
	}

	.v-cat__eyes {
		transform-origin: center;
		animation: v-cat-blink 5.4s ease-in-out infinite;
		transition: opacity 90ms ease;
	}

	.v-cat__happy {
		opacity: 0;
		transition: opacity 90ms ease;
	}

	.v-cat__blush {
		opacity: 0.75;
		transition: opacity 180ms ease;
	}

	.v-cat__bowl {
		transform-origin: 50% 100%;
		transition: transform 260ms cubic-bezier(0.34, 1.56, 0.64, 1);
	}

	.v-cat__tails {
		transform-origin: 0% 50%;
		transition: transform 260ms ease;
	}

	.v-cat__brows {
		transition: transform 200ms ease;
	}

	.v-cat__mouth {
		transform-origin: center;
		transition: transform 200ms ease;
	}

	.v-cat__wisp {
		opacity: 0;
		animation: v-cat-steam 3.2s ease-in-out infinite;
	}

	.v-cat__wisp--2 {
		animation-delay: 1.05s;
	}

	.v-cat__wisp--3 {
		animation-delay: 2.1s;
	}

	/* ---- the reaction: one hop, bowl offered, eyes shut happily ---- */

	.v-cat:hover .v-cat__body,
	.v-cat--poked .v-cat__body {
		animation: v-cat-hop 720ms cubic-bezier(0.28, 0.9, 0.4, 1);
	}

	.v-cat:hover .v-cat__shadow,
	.v-cat--poked .v-cat__shadow {
		animation: v-cat-shadow 720ms cubic-bezier(0.28, 0.9, 0.4, 1);
	}

	.v-cat:hover .v-cat__eyes,
	.v-cat--poked .v-cat__eyes {
		animation: none;
		opacity: 0;
	}

	.v-cat:hover .v-cat__happy,
	.v-cat--poked .v-cat__happy {
		opacity: 1;
	}

	.v-cat:hover .v-cat__bowl,
	.v-cat--poked .v-cat__bowl {
		transform: translateY(-9px) scale(1.07);
	}

	.v-cat:hover .v-cat__tails,
	.v-cat--poked .v-cat__tails {
		animation: v-cat-flutter 720ms ease-in-out;
	}

	.v-cat:hover .v-cat__brows,
	.v-cat--poked .v-cat__brows {
		transform: translateY(-4px);
	}

	.v-cat:hover .v-cat__mouth,
	.v-cat--poked .v-cat__mouth {
		transform: scale(1.25);
	}

	.v-cat:hover .v-cat__blush,
	.v-cat--poked .v-cat__blush {
		opacity: 1;
	}

	/* Steam goes from drifting to a proper puff, all three wisps together. */
	.v-cat:hover .v-cat__wisp,
	.v-cat--poked .v-cat__wisp {
		animation: v-cat-puff 900ms ease-out;
	}

	.v-cat:hover .v-cat__wisp--2,
	.v-cat--poked .v-cat__wisp--2 {
		animation-delay: 70ms;
	}

	.v-cat:hover .v-cat__wisp--3,
	.v-cat--poked .v-cat__wisp--3 {
		animation-delay: 140ms;
	}

	@keyframes v-cat-bob {
		0%, 100% { transform: translateY(0); }
		50% { transform: translateY(-4px); }
	}

	@keyframes v-cat-blink {
		0%, 93%, 100% { transform: scaleY(1); }
		95.5% { transform: scaleY(0.08); }
	}

	@keyframes v-cat-steam {
		0% { opacity: 0; transform: translateY(4px); }
		35% { opacity: 0.55; }
		100% { opacity: 0; transform: translateY(-9px); }
	}

	@keyframes v-cat-hop {
		0% { transform: translateY(0) scale(1, 1) rotate(0deg); }
		16% { transform: translateY(3px) scale(1.06, 0.92) rotate(0deg); }
		42% { transform: translateY(-26px) scale(0.97, 1.05) rotate(-2.5deg); }
		62% { transform: translateY(-18px) scale(1, 1.02) rotate(2deg); }
		82% { transform: translateY(2px) scale(1.05, 0.94) rotate(0deg); }
		100% { transform: translateY(0) scale(1, 1) rotate(0deg); }
	}

	@keyframes v-cat-shadow {
		0%, 100% { transform: scaleX(1); opacity: 1; }
		42% { transform: scaleX(0.72); opacity: 0.55; }
		82% { transform: scaleX(1.06); opacity: 1; }
	}

	@keyframes v-cat-flutter {
		0%, 100% { transform: rotate(0deg); }
		25% { transform: rotate(-9deg); }
		50% { transform: rotate(7deg); }
		75% { transform: rotate(-4deg); }
	}

	@keyframes v-cat-puff {
		0% { opacity: 0; transform: translateY(2px) scaleY(0.8); }
		25% { opacity: 0.95; }
		100% { opacity: 0; transform: translateY(-18px) scaleY(1.15); }
	}

	/* A still cat is a perfectly good cat. */
	@media (prefers-reduced-motion: reduce) {
		.v-cat {
			cursor: default;
		}

		.v-cat *,
		.v-cat:hover *,
		.v-cat--poked * {
			animation: none !important;
			transition: none !important;
			transform: none !important;
		}

		.v-cat .v-cat__eyes {
			opacity: 1 !important;
		}

		.v-cat .v-cat__happy,
		.v-cat .v-cat__wisp {
			opacity: 0 !important;
		}
	}
</style>
