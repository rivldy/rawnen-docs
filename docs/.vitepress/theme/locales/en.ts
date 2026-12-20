export const en = {
  hero: {
    eyebrow: 'Discord bot · Moderation + anime',
    line1: "It won't ban anyone",
    line2: 'without writing it down.',
    sub: `Rawnen moderates a server and looks after its anime habit, in one bot. Automod quotes what it caught with the links defanged, a refusal names the permission that's missing, and anime browsing answers privately until you ask it to share.`,
    primary: 'Get started',
    secondary: 'How automod works',
    note: `the bot isn't public yet, so there's no invite link to click`,
    alt: 'Pixel art of a warung at night: a lit wooden stall serving one steaming bowl, a sleeping cat on the counter, lanterns, and a train crossing behind it.',
  },
  stats: [
    { value: '4', label: `Automod rules, and that's the whole list. No caps filter, no intent guessing.` },
    { value: '9', label: `Permissions in the invite. Administrator isn't one of them, and neither is Manage Roles.` },
    { value: '23', label: 'Slash commands across moderation, lookup, tracking, and games. No prefix to collide with.' },
    { value: '60', suffix: 's', label: 'A quiz round. Long enough to read a synopsis, short enough to stay a game.' },
  ],
  temperament: {
    eyebrow: 'The temperament',
    h2: 'One rule explains most of the rest.',
    sub: `Rawnen would rather refuse in plain words than act somewhere nobody's looking.`,
    principles: [
      { label: 'Moderation', html: `<strong>Nothing happens without a record.</strong> Moderation commands refuse to run until an admin has chosen a modlog channel, because a log that quietly lands in public is worse than being made to choose. Automod quotes what it caught with the links defanged, so a tired moderator at 2am can't click the phishing link the report is about. And when the bot can't do something, it names the permission that's missing instead of failing where nobody can see it fail.` },
      { label: 'Anime & manga', html: `<strong>The same instinct, pointed the other way.</strong> Browsing answers privately, so a channel doesn't fill up with other people's searches, and <code>share:true</code> is how a result reaches everyone on purpose. Ambiguous titles get a menu rather than a guess, explicit titles follow Discord's own age-restricted flag on the channel, and nothing posts on a schedule until an admin picks a channel and turns it on.` },
    ],
  },
  features: {
    eyebrow: "What's in the bot",
    h2: 'Two jobs, one set of manners.',
    sub: `Every feature below is documented from the code that runs it, including the parts it deliberately doesn't do.`,
    cards: [
      { cls: 'v-card--7 v-card--amber', eyebrow: 'Automod', h3: 'It reads edits, too.', p: `Phishing links, profanity, mention spam, and message spam, scanned when a message arrives and again when it's edited — so turning an old message into a phishing link doesn't get around it. It's on by default, which is exactly why the modlog is worth doing first.`, codes: ['phishing', 'mentions', 'spam'], items: [`Three report codes for four rules — <code>spam</code> covers profanity too, and the reason line tells them apart`, 'Thresholds you can move per server, and a word list you can extend past the English default', 'Escalation that turns three violations in a day into a timeout, with a DM explaining why', `<code>delete_offending:false</code> turns it into a reporter, if you'd rather watch first`], link: '/moderation/automod', linkText: 'Read the automod docs' },
      { cls: 'v-card--5 v-card--chili', eyebrow: 'Moderation', h3: 'One history, one modlog.', p: `Warns, kicks, bans, timeouts, and bulk deletion, all written down in the same shape so the channel can be scanned for “what happened tonight” and searched for one person's name.`, items: [`Moderators can't act sideways or upwards`, 'Confirmations stay private; the person on the receiving end gets a DM that explains it', `What doesn't get logged is documented too, audit-log hole included`], link: '/moderation/manual-moderation', linkText: 'Manual moderation' },
      { cls: 'v-card--5 v-card--anime', eyebrow: 'Lookup', h3: 'A menu, not a guess.', p: 'Search anime, manga, characters, people, and studios, then drill into episodes, staff, related entries, reviews, and trailers. When a title could mean three things, the bot asks.', items: ['Character results name the work each one is known from', 'Very long shows say where the episode list stopped, instead of ending quietly', 'Data from MyAnimeList via Tenrai, credited on every card'], link: '/anime-manga/lookup', linkText: 'Lookup and search' },
      { cls: 'v-card--7 v-card--schedule', eyebrow: 'Tracking & schedules', h3: 'Nothing posts until you ask it to.', p: `A watchlist of your own, seasons and a broadcast schedule with countdowns in the reader's own time zone, and three scheduled posts that stay off until an admin chooses a channel and switches each one on separately.`, items: ['Follow notifications, a season digest, and an anime of the day', 'One post per title per slot, in a channel — not a DM per follower', 'Schedules group by Japanese broadcast day unless you say otherwise'], link: '/anime-manga/watchlist-and-alerts', linkText: 'Watchlists and alerts' },
      { cls: 'v-card--6 v-card--quiz', eyebrow: 'Games', h3: 'Polls that survive a restart.', p: `A multiple-choice quiz with pictures the bot re-uploads itself, so they don't vanish when a CDN has a bad day, plus a server leaderboard and versus polls that keep counting through a restart because the votes live in the database.`, items: [], link: '/anime-manga/quiz-versus', linkText: 'Quiz and versus' },
      { cls: 'v-card--6 v-card--manga', eyebrow: 'Sharing & explicit content', h3: 'Private is the default.', p: `Exploration answers only you, and sharing is a decision you make with <code>share:true</code>. Explicit titles follow Discord's age-restricted flag on the channel you asked in — including in shared lists, where somebody else pressing the buttons gets their own private copy.`, items: [], link: '/anime-manga/explicit-content', linkText: 'How sharing works' },
    ],
  },
  setup: {
    eyebrow: 'Starting out',
    h2: 'Setup is short. The order matters a little.',
    sub: `Automod starts working the moment the bot joins, while manual moderation waits for a modlog. That's the whole reason to do the modlog first rather than eventually.`,
    steps: [
      { h3: 'Invite it, then lift the role', html: `<a href="{p}/getting-started/invite">The invite</a> asks for nine permissions and Administrator isn't one of them. <a href="{p}/getting-started/permissions">Permissions</a> explains each one, including what still works if you grant only part of the set. Put the bot's role above the roles you expect it to moderate, or Discord won't let it act on them.` },
      { h3: 'Give it somewhere to write', html: `Make a staff-only channel and point the bot at it. It checks View Channel, Send Messages, and Embed Links while you're still standing there, and names any that are missing.`, cmd: '/modlog set channel:#modlog' },
      { h3: 'Then tune it', html: `<a href="{p}/getting-started/first-setup">First setup</a> covers who counts as a moderator, the automod defaults most servers change first, and the optional anime channel. If you'd rather look around before automod deletes anything, that's one command too.`, cmd: '/modconfig automod show' },
    ],
  },
  next: {
    eyebrow: 'Where to go next',
    h2: 'Start from the question you have.',
    rows: [
      { q: 'Setting up rules?', a: `Automod covers what each filter does and what it deliberately doesn't do, and the modlog page shows what lands in the record.`, link: '/moderation/automod' },
      { q: 'Here for anime?', a: 'Lookup and search is the main entry point. Watchlists covers tracking and the scheduled posts, and explicit content explains why some genres only show up in age-restricted channels.', link: '/anime-manga/lookup' },
      { q: 'Who can run what?', a: `Discord's own permissions split moderation up by command. A whitelisted role doesn't — it passes everything, bans included, and the page says so before you use it.`, link: '/getting-started/permissions' },
      { q: 'Want exact syntax?', a: `Discord's own command picker is the accurate source for now, for the reason in the panel below. The guides do show real commands where a task needs one.`, link: '/reference/commands' },
    ],
  },
  unfinished: {
    eyebrow: 'Before you rely on any of this',
    h2: "Two parts of these docs aren't finished.",
    items: [
      { h3: 'The command reference', html: `It's still a <a href="{p}/reference/commands">placeholder</a>. It'll be generated from the bot's own command definitions rather than written by hand, and that pipeline hasn't been built, so there's deliberately no hand-copied list here to go stale in the meantime.` },
      { h3: 'The legal pages', html: `The <a href="{p}/legal/privacy">privacy policy</a> and <a href="{p}/legal/terms">terms</a> are drafts with the facts filled in, not finished legal text. They need a proper pass before the bot goes up for Discord verification.` },
      { h3: 'The invite', html: `There isn't one. The bot isn't public yet, so the <a href="{p}/getting-started/invite">invite page</a> describes the invite — its scopes and its exact permissions integer — rather than linking to something that doesn't exist.` },
    ],
  },
  closing: {
    before: 'Start with ', accent: 'the modlog.',
    p: `It's one command, and it's the difference between a bot you can audit and one that deletes messages into the void.`,
    primary: 'First setup', secondary: 'What an entry looks like',
  },
  footer: {
    brand: 'Rawnen is a Discord bot for server moderation and anime & manga. These docs are written from the code that runs it.',
    credit: 'Anime and manga data from MyAnimeList via Tenrai.',
    status: "The bot isn't public yet.",
    github: 'Docs on GitHub',
  },
  mockup: {
    caption: 'An illustration of two things Rawnen posts: an automod report in a modlog channel, and an anime lookup card shared into a channel.',
    channels: 'Text channels',
    today1: 'Today at 02:14', today2: 'Today at 21:03',
    used: 'used',
    shareNote: `Private by default. This one's here because mira passed <code>share:true</code>.`,
  },
  notFound: { h1: "Nothing's written down here.", sub: 'Page not found. The section tabs above still work.', home: 'Back to the homepage', start: 'Getting started' },
}
export type LandingStrings = typeof en
