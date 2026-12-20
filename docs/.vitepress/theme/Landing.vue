<script setup>
import DiscordMockup from './DiscordMockup.vue'
import HeroCat from './HeroCat.vue'
import Mark from './Mark.vue'
import { site } from '../site.config.ts'
</script>

<template>
<div class="v-home">
<section class="v-hero">
	<div class="v-hero__copy">
		<p class="v-eyebrow v-hero__eyebrow">Discord bot · Moderation + anime</p>
		<h1 id="_top">
			<span class="v-hero__line v-hero__line--chili">It won't ban anyone</span>
			<span class="v-hero__line">without writing it down.</span>
		</h1>
		<p class="v-hero__sub">
			Rawnen moderates a server and looks after its anime habit, in one bot.
			Automod quotes what it caught with the links defanged, a refusal names the
			permission that's missing, and anime browsing answers privately until you
			ask it to share.
		</p>
		<div class="v-hero__actions">
			<a href="/getting-started/invite" class="v-btn v-btn--primary">Get started <span aria-hidden="true">→</span></a>
			<a href="/moderation/automod" class="v-btn v-btn--outline">How automod works</a>
		</div>
		<p class="v-hero__note">
			<span aria-hidden="true">//</span> the bot isn't public yet, so there's no invite
			link to click
		</p>
	</div>
	<HeroCat class="v-hero__cat" />
	<figure class="v-hero__banner">
		<picture>
			<source media="(max-width: 63.99rem)" srcset="/rawnen-warung-mobile.svg" width="768" height="512" />
			<img src="/rawnen-warung-hero.svg" width="1328" height="512" fetchpriority="high" alt="Pixel art of a warung at night: a lit wooden stall serving one steaming bowl, a sleeping cat on the counter, lanterns, and a train crossing behind it." />
		</picture>
	</figure>
</section>
<div class="v-landing">

	<div class="v-stats">
		<div class="v-stat">
			<p class="v-stat__value">4</p>
			<p class="v-stat__label">Automod rules, and that's the whole list. No caps filter, no intent
				guessing.</p>
		</div>
		<div class="v-stat">
			<p class="v-stat__value">9</p>
			<p class="v-stat__label">Permissions in the invite. Administrator isn't one of them, and neither
				is Manage Roles.</p>
		</div>
		<div class="v-stat">
			<p class="v-stat__value">23</p>
			<p class="v-stat__label">Slash commands across moderation, lookup, tracking, and games. No prefix
				to collide with.</p>
		</div>
		<div class="v-stat">
			<p class="v-stat__value">60<span>s</span></p>
			<p class="v-stat__label">A quiz round. Long enough to read a synopsis, short enough to stay a game.</p>
		</div>
	</div>

	<section class="v-section">
		<div class="v-section__head">
			<p class="v-eyebrow">The temperament</p>
			<h2 id="one-rule-explains-most-of-the-rest">One rule explains most of the rest.</h2>
			<p class="v-section__sub">Rawnen would rather refuse in plain words than act somewhere nobody's
				looking.</p>
		</div>

		<div class="v-principles">
			<div class="v-principle">
				<p class="v-principle__label">Moderation</p>
				<p><strong>Nothing happens without a record.</strong> Moderation commands
					refuse to run until an admin has chosen a modlog channel, because a log
					that quietly lands in public is worse than being made to choose. Automod
					quotes what it caught with the links defanged, so a tired moderator at
					2am can't click the phishing link the report is about. And when the bot
					can't do something, it names the permission that's missing instead of
					failing where nobody can see it fail.</p>
			</div>
			<div class="v-principle">
				<p class="v-principle__label">Anime &amp; manga</p>
				<p><strong>The same instinct, pointed the other way.</strong> Browsing
					answers privately, so a channel doesn't fill up with other people's
					searches, and <code>share:true</code> is how a result reaches everyone
					on purpose. Ambiguous titles get a menu rather than a guess, explicit
					titles follow Discord's own age-restricted flag on the channel, and
					nothing posts on a schedule until an admin picks a channel and turns it
					on.</p>
			</div>
		</div>
		<DiscordMockup />
	</section>

	<section class="v-section">
		<div class="v-section__head v-section__head--center">
			<p class="v-eyebrow">What's in the bot</p>
			<h2 id="two-jobs-one-set-of-manners">Two jobs, one set of manners.</h2>
			<p class="v-section__sub">Every feature below is documented from the code that runs it, including
				the parts it deliberately doesn't do.</p>
		</div>

		<div class="v-cards">
			<article class="v-card v-card--7 v-card--amber">
				<div class="v-card__icon"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m14.72 8.79-4.29 4.3-1.65-1.65a1 1 0 1 0-1.41 1.41l2.35 2.36a1 1 0 0 0 1.41 0l5-5a1.002 1.002 0 1 0-1.41-1.42ZM12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 18a8 8 0 1 1 0-16.001A8 8 0 0 1 12 20Z"/></svg></div>
				<p class="v-eyebrow">Automod</p>
				<h3>It reads edits, too.</h3>
				<p>Phishing links, profanity, mention spam, and message spam, scanned when
					a message arrives and again when it's edited — so turning an old message
					into a phishing link doesn't get around it. It's on by default, which is
					exactly why the modlog is worth doing first.</p>
				<div class="v-codes">
					<code>phishing</code>
					<code>mentions</code>
					<code>spam</code>
				</div>
				<ul>
					<li>Three report codes for four rules — <code>spam</code> covers profanity too, and the reason line tells them apart</li>
					<li>Thresholds you can move per server, and a word list you can extend past the English default</li>
					<li>Escalation that turns three violations in a day into a timeout, with a DM explaining why</li>
					<li><code>delete_offending:false</code> turns it into a reporter, if you'd rather watch first</li>
				</ul>
				<a class="v-card__link" href="/moderation/automod">Read the automod docs <span>→</span></a>
			</article>

			<article class="v-card v-card--5 v-card--chili">
				<div class="v-card__icon"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 7.24a1 1 0 0 0-.29-.71l-4.24-4.24a1 1 0 0 0-1.1-.22 1 1 0 0 0-.32.22l-2.83 2.83L2.29 16.05a1 1 0 0 0-.29.71V21a1 1 0 0 0 1 1h4.24a1 1 0 0 0 .76-.29l10.87-10.93L21.71 8c.1-.1.17-.2.22-.33a1 1 0 0 0 0-.24v-.14l.07-.05ZM6.83 20H4v-2.83l9.93-9.93 2.83 2.83L6.83 20ZM18.17 8.66l-2.83-2.83 1.42-1.41 2.82 2.82-1.41 1.42Z"/></svg></div>
				<p class="v-eyebrow">Moderation</p>
				<h3>One history, one modlog.</h3>
				<p>Warns, kicks, bans, timeouts, and bulk deletion, all written down in the
					same shape so the channel can be scanned for “what happened tonight” and
					searched for one person's name.</p>
				<ul>
					<li>Moderators can't act sideways or upwards</li>
					<li>Confirmations stay private; the person on the receiving end gets a DM that explains it</li>
					<li>What doesn't get logged is documented too, audit-log hole included</li>
				</ul>
				<a class="v-card__link" href="/moderation/manual-moderation">Manual moderation <span>→</span></a>
			</article>

			<article class="v-card v-card--5 v-card--anime">
				<div class="v-card__icon"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.17 2.06A13.1 13.1 0 0 0 19 1.87a12.94 12.94 0 0 0-7 2.05 12.94 12.94 0 0 0-7-2 13.1 13.1 0 0 0-2.17.19 1 1 0 0 0-.83 1v12a1 1 0 0 0 1.17 1 10.9 10.9 0 0 1 8.25 1.91l.12.07h.11a.91.91 0 0 0 .7 0h.11l.12-.07A10.899 10.899 0 0 1 20.83 16 1 1 0 0 0 22 15V3a1 1 0 0 0-.83-.94ZM11 15.35a12.87 12.87 0 0 0-6-1.48H4v-10c.333-.02.667-.02 1 0a10.86 10.86 0 0 1 6 1.8v9.68Zm9-1.44h-1a12.87 12.87 0 0 0-6 1.48V5.67a10.86 10.86 0 0 1 6-1.8c.333-.02.667-.02 1 0v10.04Zm1.17 4.15a13.098 13.098 0 0 0-2.17-.19 12.94 12.94 0 0 0-7 2.05 12.94 12.94 0 0 0-7-2.05c-.727.003-1.453.066-2.17.19A1 1 0 0 0 2 19.21a1 1 0 0 0 1.17.79 10.9 10.9 0 0 1 8.25 1.91 1 1 0 0 0 1.16 0A10.9 10.9 0 0 1 20.83 20a1 1 0 0 0 1.17-.79 1 1 0 0 0-.83-1.15Z"/></svg></div>
				<p class="v-eyebrow">Lookup</p>
				<h3>A menu, not a guess.</h3>
				<p>Search anime, manga, characters, people, and studios, then drill into
					episodes, staff, related entries, reviews, and trailers. When a title
					could mean three things, the bot asks.</p>
				<ul>
					<li>Character results name the work each one is known from</li>
					<li>Very long shows say where the episode list stopped, instead of ending quietly</li>
					<li>Data from MyAnimeList via Tenrai, credited on every card</li>
				</ul>
				<a class="v-card__link" href="/anime-manga/lookup">Lookup and search <span>→</span></a>
			</article>

			<article class="v-card v-card--7 v-card--schedule">
				<div class="v-card__icon"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M15.1 12.6 13 11.4V7a1 1 0 0 0-2 0v5a1 1 0 0 0 .5.9l2.6 1.5a1 1 0 1 0 1-1.8M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2m0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8"/></svg></div>
				<p class="v-eyebrow">Tracking &amp; schedules</p>
				<h3>Nothing posts until you ask it to.</h3>
				<p>A watchlist of your own, seasons and a broadcast schedule with
					countdowns in the reader's own time zone, and three scheduled posts that
					stay off until an admin chooses a channel and switches each one on
					separately.</p>
				<ul>
					<li>Follow notifications, a season digest, and an anime of the day</li>
					<li>One post per title per slot, in a channel — not a DM per follower</li>
					<li>Schedules group by Japanese broadcast day unless you say otherwise</li>
				</ul>
				<a class="v-card__link" href="/anime-manga/watchlist-and-alerts">Watchlists and alerts <span>→</span></a>
			</article>

			<article class="v-card v-card--6 v-card--quiz">
				<div class="v-card__icon"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 9.67a1 1 0 0 0-.86-.67l-5.69-.83L12.9 3a1 1 0 0 0-1.8 0L8.55 8.16 2.86 9a1 1 0 0 0-.81.68 1 1 0 0 0 .25 1l4.13 4-1 5.68a1 1 0 0 0 1.45 1.07L12 18.76l5.1 2.68c.14.08.3.12.46.12a1 1 0 0 0 .99-1.19l-1-5.68 4.13-4A1 1 0 0 0 22 9.67Zm-6.15 4a1 1 0 0 0-.29.89l.72 4.19-3.76-2a1 1 0 0 0-.94 0l-3.76 2 .72-4.19a1 1 0 0 0-.29-.89l-3-3 4.21-.61a1 1 0 0 0 .76-.55L12 5.7l1.88 3.82a1 1 0 0 0 .76.55l4.21.61-3 2.99Z"/></svg></div>
				<p class="v-eyebrow">Games</p>
				<h3>Polls that survive a restart.</h3>
				<p>A multiple-choice quiz with pictures the bot re-uploads itself, so they
					don't vanish when a CDN has a bad day, plus a server leaderboard and
					versus polls that keep counting through a restart because the votes live
					in the database.</p>
				<a class="v-card__link" href="/anime-manga/quiz-versus">Quiz and versus <span>→</span></a>
			</article>

			<article class="v-card v-card--6 v-card--manga">
				<div class="v-card__icon"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 13a1.5 1.5 0 0 0-1 2.6V17a1 1 0 0 0 2 0v-1.4a1.5 1.5 0 0 0-1-2.6m5-4V7A5 5 0 0 0 7 7v2a3 3 0 0 0-3 3v7a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-7a3 3 0 0 0-3-3M9 7a3 3 0 0 1 6 0v2H9Zm9 12a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1Z"/></svg></div>
				<p class="v-eyebrow">Sharing &amp; explicit content</p>
				<h3>Private is the default.</h3>
				<p>Exploration answers only you, and sharing is a decision you make with <code>share:true</code>. Explicit titles follow Discord's age-restricted
					flag on the channel you asked in — including in shared lists, where
					somebody else pressing the buttons gets their own private copy.</p>
				<a class="v-card__link" href="/anime-manga/explicit-content">How sharing works <span>→</span></a>
			</article>
		</div>
	</section>

	<section class="v-section">
		<div class="v-section__head">
			<p class="v-eyebrow">Starting out</p>
			<h2 id="setup-is-short-the-order-matters-a-little">Setup is short. The order matters a little.</h2>
			<p class="v-section__sub">Automod starts working the moment the bot joins, while manual moderation
				waits for a modlog. That's the whole reason to do the modlog first rather
				than eventually.</p>
		</div>

		<div class="v-steps">
			<div class="v-step">
				<p class="v-step__num">01</p>
				<h3>Invite it, then lift the role</h3>
				<p><a href="/getting-started/invite">The invite</a> asks for nine
					permissions and Administrator isn't one of them. <a href="/getting-started/permissions">Permissions</a> explains each
					one, including what still works if you grant only part of the set. Put the
					bot's role above the roles you expect it to moderate, or Discord won't let
					it act on them.</p>
			</div>
			<div class="v-step">
				<p class="v-step__num">02</p>
				<h3>Give it somewhere to write</h3>
				<p>Make a staff-only channel and point the bot at it. It checks View Channel,
					Send Messages, and Embed Links while you're still standing there, and names
					any that are missing.</p>
				<p class="v-step__cmd">/modlog set channel:#modlog</p>
			</div>
			<div class="v-step">
				<p class="v-step__num">03</p>
				<h3>Then tune it</h3>
				<p><a href="/getting-started/first-setup">First setup</a> covers who counts
					as a moderator, the automod defaults most servers change first, and the
					optional anime channel. If you'd rather look around before automod deletes
					anything, that's one command too.</p>
				<p class="v-step__cmd">/modconfig automod show</p>
			</div>
		</div>
	</section>

	<section class="v-section">
		<div class="v-section__head">
			<p class="v-eyebrow">Where to go next</p>
			<h2 id="start-from-the-question-you-have">Start from the question you have.</h2>
		</div>

		<div class="v-rows">
			<a class="v-row" href="/moderation/automod">
				<p class="v-row__q">Setting up rules?</p>
				<p class="v-row__a">Automod covers what each filter does and what it deliberately doesn't do,
					and the modlog page shows what lands in the record.</p>
				<span class="v-row__arrow">→</span>
			</a>
			<a class="v-row" href="/anime-manga/lookup">
				<p class="v-row__q">Here for anime?</p>
				<p class="v-row__a">Lookup and search is the main entry point. Watchlists covers tracking and
					the scheduled posts, and explicit content explains why some genres only
					show up in age-restricted channels.</p>
				<span class="v-row__arrow">→</span>
			</a>
			<a class="v-row" href="/getting-started/permissions">
				<p class="v-row__q">Who can run what?</p>
				<p class="v-row__a">Discord's own permissions split moderation up by command. A whitelisted
					role doesn't — it passes everything, bans included, and the page says so
					before you use it.</p>
				<span class="v-row__arrow">→</span>
			</a>
			<a class="v-row" href="/reference/commands">
				<p class="v-row__q">Want exact syntax?</p>
				<p class="v-row__a">Discord's own command picker is the accurate source for now, for the reason
					in the panel below. The guides do show real commands where a task needs one.</p>
				<span class="v-row__arrow">→</span>
			</a>
		</div>
	</section>

	<section class="v-section">
		<div class="v-unfinished">
			<p class="v-eyebrow">Before you rely on any of this</p>
			<h2 id="two-parts-of-these-docs-aren-t-finished">Two parts of these docs aren't finished.</h2>
			<div class="v-unfinished__grid">
				<div>
					<h3>The command reference</h3>
					<p>It's still a <a href="/reference/commands">placeholder</a>. It'll be
						generated from the bot's own command definitions rather than written by
						hand, and that pipeline hasn't been built, so there's deliberately no
						hand-copied list here to go stale in the meantime.</p>
				</div>
				<div>
					<h3>The legal pages</h3>
					<p>The <a href="/legal/privacy">privacy policy</a> and <a href="/legal/terms">terms</a> are drafts with the facts filled in,
						not finished legal text. They need a proper pass before the bot goes up
						for Discord verification.</p>
				</div>
				<div>
					<h3>The invite</h3>
					<p>There isn't one. The bot isn't public yet, so the <a href="/getting-started/invite">invite page</a> describes the invite
						— its scopes and its exact permissions integer — rather than linking to
						something that doesn't exist.</p>
				</div>
			</div>
		</div>
	</section>

	<section class="v-closing">
		<h2 id="start-with-the-modlog">Start with <span>the modlog.</span></h2>
		<p>It's one command, and it's the difference between a bot you can audit and one
			that deletes messages into the void.</p>
		<div class="v-closing__actions">
			<a class="v-btn v-btn--primary" href="/getting-started/first-setup">First setup <span aria-hidden="true">→</span></a>
			<a class="v-btn v-btn--outline" href="/moderation/modlog">What an entry looks like</a>
		</div>
	</section>

	<footer class="v-footer">
		<div class="v-footer__grid">
			<div class="v-footer__brand">
				<Mark :size="44" />
				<p>Rawnen is a Discord bot for server moderation and anime &amp; manga.
					These docs are written from the code that runs it.</p>
			</div>
			<div>
				<h3>Getting started</h3>
				<ul>
					<li><a href="/getting-started/invite">Invite the bot</a></li>
					<li><a href="/getting-started/permissions">Permissions</a></li>
					<li><a href="/getting-started/first-setup">First setup</a></li>
				</ul>
			</div>
			<div>
				<h3>Moderation</h3>
				<ul>
					<li><a href="/moderation/automod">Automod</a></li>
					<li><a href="/moderation/manual-moderation">Manual moderation</a></li>
					<li><a href="/moderation/modlog">The modlog</a></li>
				</ul>
			</div>
			<div>
				<h3>Anime &amp; manga</h3>
				<ul>
					<li><a href="/anime-manga/lookup">Lookup and search</a></li>
					<li><a href="/anime-manga/seasons-schedule">Seasons and schedule</a></li>
					<li><a href="/anime-manga/discovery">Discovery</a></li>
					<li><a href="/anime-manga/watchlist-and-alerts">Watchlists and alerts</a></li>
					<li><a href="/anime-manga/quiz-versus">Quiz and versus</a></li>
				</ul>
			</div>
			<div>
				<h3>Reference</h3>
				<ul>
					<li><a href="/reference/commands">Command reference</a></li>
					<li><a href="/legal/privacy">Privacy Policy</a></li>
					<li><a href="/legal/terms">Terms of Service</a></li>
					<li><a :href="site.github">Docs on GitHub</a></li>
				</ul>
			</div>
		</div>
		<div class="v-footer__legal">
			<p>Anime and manga data from MyAnimeList via Tenrai.</p>
			<p>The bot isn't public yet.</p>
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
