# Rawnen docs

Documentation site for **Rawnen**, a Discord bot for server moderation and
anime & manga. The bot's own repository is private; this one is public because
the docs are for the people who use the bot.

Built with [VitePress](https://vitepress.dev/) on Node and pnpm, with a custom
theme built on VitePress's own extension points.

> **Status: not finished, and the site says so.** The structure, navigation,
> and introductions are real. The command reference is still a placeholder,
> and the Privacy Policy and Terms are outlines with the facts filled in, not
> finished legal text. The bot isn't public yet, so there is deliberately no
> invite link anywhere.

## The site address

The site URL and the repository link live in one file:
`docs/.vitepress/site.config.ts`, set to `https://rawnen-docs.pages.dev`
and `rivldy/rawnen-docs`. The repository exists; the Cloudflare Pages
project doesn't yet, so the URL is still the intended address rather than
a live one. The sitemap, the GitHub icon in the header, and the landing
footer all read from that file, so a different domain later is a one-line
edit.

## Running it locally

You need Node 20 or newer and pnpm. The pnpm version is pinned in
`package.json`, and `.nvmrc` pins Node 24.22.1 for anyone using a version
manager. The older Node floor is deliberate — see the CPU section below
before raising it.

```sh
pnpm install
pnpm dev      # dev server with live reload
pnpm build    # static site into docs/.vitepress/dist/, search index included
pnpm preview  # serve the built site
```

## Why VitePress, and what the CPU has to do with it

This site used to be Astro Starlight. The writing and the layout came
across from there, and the palette changed later when the bot got its new
name. The move wasn't about features. Starlight's
search is Pagefind, and Pagefind ships a native binary built for a newer
x86-64 than the laptop this site gets maintained on. The binary died with an
illegal instruction the moment it started, which surfaced as `write EPIPE`
and "Pagefind backend closed" at the very end of an otherwise clean build.
Bun isn't an option on that machine either, for the same reason — it was
tried, and it gave `illegal instruction` too.

VitePress's local search is MiniSearch, which is plain JavaScript, so
Pagefind is gone entirely. That doesn't make the tree free of native code,
though. Vite 5 brings esbuild and Rollup, and both ship native binaries.
Both were checked by disassembly. Rollup's addon doesn't contain a single
SSE3, SSSE3, SSE4, POPCNT, or AVX instruction in its 408,176 instructions —
it's baseline x86-64, and the 252 `tzcnt` encodings are the one thing that
looks modern until you remember that encoding runs as `bsf` on a CPU that
predates BMI. esbuild is a Go binary, so it does contain SSSE3, SSE4.1,
SSE4.2, and POPCNT code, but that code sits in clusters behind Go's
runtime CPU detection rather than spread through the program. There is
AVX2 in there too, mostly Go's crypto and hashing routines, and it sits in
the same kind of clusters — which is exactly what you'd expect from
dispatch, and exactly what Pagefind didn't do. Running it with `GODEBUG=cpu.all=off` produces
byte-identical output, which shows the fallback paths exist and get used.

Be clear about what that proves, though. Disassembly plus a runtime flag on
a modern CPU is strong evidence, not a build on the old laptop. QEMU wasn't
available to emulate a Core 2, so the first `pnpm install && pnpm build` on
that machine is still the real test. Shiki's `onig.wasm` is the only other
binary in the tree, and WebAssembly doesn't care how old the CPU is.

That is also why VitePress stays on 1.6.4 with Vite 5.4.21 rather than
chasing a newer Vite. A newer toolchain would swap in Rolldown and possibly
LightningCSS, which are new native binaries with their own CPU floors, and
the ones here are the ones that were actually checked.

Node itself isn't the worry here. The old site's build ran on that laptop
under Node and pnpm right up to the moment Pagefind started, so the runtime
is proven on the hardware that matters. The native binaries inside the
dependency tree are the only open question, and they're the reason this
section exists.

## How the content is organised

Pages live in `docs/`, one folder per sidebar section. The sidebar in
`docs/.vitepress/config.ts` is explicit rather than generated, so adding a
page means adding a file and one line to the sidebar.

```text
docs/
├── index.md             landing page (the markup is a theme component)
├── getting-started/     invite, permissions, first setup
├── moderation/          automod, manual moderation, modlog
├── anime-manga/         lookup, seasons, discovery, watchlists, quiz, explicit content
├── reference/           command reference (generated later, see below)
└── legal/               privacy policy and terms, both still drafts
```

Pages don't carry their own `# H1`. The theme renders the section eyebrow,
the title, and the frontmatter description as a lead paragraph, so a page's
Markdown starts with its first real paragraph and `##` is the first heading
level in the file.

English is the root, and the whole site is also in Indonesian (`/id/`) and
Mandarin (`/zh/`, Simplified), landing page included. Translated headings
keep their English anchor ids explicitly, so every `#anchor` link works
identically in all three languages and a heading can be reworded without
breaking a link. The bot's own Discord output stays English everywhere,
because that's what it actually posts. The Mandarin hasn't been read by a
native speaker yet; the legal translations say the English version
prevails if they disagree.

A first-time visitor lands in the language their device asks for, on the
same page they asked for. The inline script in `docs/.vitepress/language.ts`
reads `navigator.languages` in order before the page paints, and it only
redirects between pages that exist in the target language, so the 404 and
unknown URLs are left alone. Picking a language by hand ends detection for
good — an automatic redirect stores nothing, because a borrowed device
shouldn't lock in the next person. Any `zh` gets Simplified, zh-TW included,
while Malay deliberately isn't treated as Indonesian. Crawlers are skipped,
and with JavaScript off or storage blocked the site is simply the static
site it was.

## The command reference, and why it isn't here yet

The reference will be generated from the bot's slash command definitions
rather than typed out by hand, because a hand-written list is only accurate
on the day someone writes it. That pipeline is **deliberately postponed**,
and nothing in this repository pretends otherwise — `reference/commands.md`
is a placeholder that explains the plan.

When it gets built, the shape is:

1. A script in the bot's repository exports `commands.json` — name,
   description, options, required permissions, category.
2. A GitHub Action there pushes that file here whenever the bot's `main`
   changes. It holds command metadata only, so nothing private crosses into
   this public repository. The token it uses should be fine-grained and
   scoped to this repository alone.
3. This site builds the reference pages and their sidebar from that JSON.

The part worth getting right from the start: Discord limits command
descriptions to a short line, while docs need examples and caveats. So the
longer explanations will live here, keyed by command name, and get merged
with the generated data at build time. Regenerating the data must never be
able to overwrite something a person wrote.

## Deployment

The intended home is Cloudflare Pages, building from Git. There's no Wrangler
configuration here on purpose — Pages builds from the repository, and the
build settings live in the dashboard.

Use these values when connecting the repository:

| Cloudflare setting | Value |
| --- | --- |
| Project name | whatever you want the `pages.dev` subdomain to be |
| Production branch | `main` |
| Framework preset | `None` |
| Build command | `pnpm install --frozen-lockfile && pnpm build` |
| Build output directory | `docs/.vitepress/dist` |
| Root directory | leave empty |
| Build variable `PNPM_VERSION` | `12.30.1` |
| Build variable `SKIP_DEPENDENCY_INSTALL` | `true` |

A few of those deserve a warning.

`PNPM_VERSION` isn't optional. Cloudflare's build image v3 ships pnpm 10.11.1
by default and doesn't read the pinned `packageManager` field, so without
the variable it would build with a different pnpm than the one that produced
`pnpm-lock.yaml`. Node needs no dashboard variable, because `.nvmrc` in this
repository pins 24.22.1 and the image honours it.

`SKIP_DEPENDENCY_INSTALL=true` stops Cloudflare from installing dependencies
itself before the build command runs. The build command already does a frozen
install, and letting both happen means the first install can use settings
this repository never agreed to.

There's no `base` in the VitePress config, because Pages serves the project
from the root of its subdomain. URLs are clean, so `/moderation/automod` is
the address and there's no trailing slash. If a custom domain arrives later,
only `site.config.ts` changes.

These settings were checked against Cloudflare's build image documentation,
not against a live project, so the first deployment is also the first real
test of this table.

## Not set up yet

- **The Cloudflare project.** The repository exists, but its Pages project
  doesn't, so nothing here is deployed yet.
- **The bot's own name.** These docs say Rawnen throughout, but the Discord
  bot still runs under its old name until the soak test finishes.
- **The invite link.** The bot isn't public yet.
- **Legal text.** Both pages need a real pass before Discord verification.
- **The command reference pipeline.** Postponed on purpose, see above.

## The design, and where it lives

The site borrows its layout language from kilo.ai — monospace for display
type and labels, hairline borders, one accent used sparingly — but the
palette is the name. Rawon gives it the dark: kluwek broth near-black brown
`#17100D` for the landing and the dark docs. Ramen gives it the lights:
noodle cream `#F3DFB8`, salted-egg amber `#E99B1F`, paper `#FBF4E6`, and
sambal chili `#D94F26` as the main accent, with narutomaki pink, scallion
green, and a deep ramen-bowl indigo kept to small per-feature notes. Shounen
is the energy and seinen is the restraint, so the brights stay sparing
rather than turning into a food blog. There's one theme, dark, and no
switch: the landing used to stay dark while the toggle flipped the docs
behind it, which read as a broken control, so Akbar had light mode removed
entirely. `appearance: 'force-dark'` means a light OS preference or a
stale stored preference can't bring it back.

Chili red-orange on dark brown looks great and fails AA if you let it, so
text doesn't use the brand hex. Links use `#ffb08a` (10.6:1), the primary
button is `#c23c12` under white
(5.32:1), and the exact chili appears where contrast isn't load-bearing.

The theme extends VitePress's default theme through its slots and CSS
variables rather than forking it, which keeps search, the outline, the
sidebar, and the mobile menu maintained by someone else.

- `docs/.vitepress/theme/custom.css` holds the tokens and the documentation
  chrome. The `--sl-*` token names came over from the Starlight site on
  purpose, so the two designs stay easy to compare, and VitePress's `--vp-*`
  variables are mapped onto them.
- `docs/.vitepress/theme/landing.css` is the homepage only. It deepens a
  few tokens under `:root:has(.v-landing)` so the banner fade has one
  colour to dissolve into.
- `docs/.vitepress/theme/locales/` holds the landing copy, one shape for
  three languages, so a section can't quietly exist in English only.
- `Layout.vue` wires the pieces into the default theme's slots: the warung
  cat and the DOCS label, the section tabs, the page title, and the 404.
- `Mark.vue` is the only file that names the logo SVGs, so changing the
  mascot means replacing the files in `docs/public/` and nothing else.
- `SectionTabs.vue` is the second row of the header. `--vp-nav-height` covers
  both rows, which is what makes the sidebar, the outline, and the mobile
  local nav all start below the tabs instead of underneath them.
- `Landing.vue` and `DiscordMockup.vue` are the homepage. The pixel-art
  warung art bleeds in from the right of the hero and fades into the broth
  through a CSS mask, and the Discord mockup sits
  lower, in the temperament section, where it's evidence for the claims
  above it rather than a second hero competing with the art. The mockup is
  HTML and CSS rather than a screenshot, and its embed fields follow what
  the bot actually posts.
- `docs/.vitepress/sections.ts` lists the top-level sections for the tabs and
  eyebrows. Adding a section means touching it as well as the sidebar in
  `config.ts`.

Fonts are Inter and JetBrains Mono through Fontsource, so a page makes no
third-party requests.

Two traps are worth knowing about. Local search only sees Markdown, and the
homepage is a Vue component, so without the `_render` hook in `config.ts` the
landing pages simply wouldn't be in the index; the hook feeds the indexer
each locale's string dictionary, which means the searchable words can't
drift from the visible ones. MiniSearch also splits on spaces by default,
which would make a whole Chinese sentence one token, so the config gives
it an `Intl.Segmenter` tokenizer. And pnpm refuses to run dependency build scripts unless
they're allowed by name, so `pnpm-workspace.yaml` lists esbuild — its
postinstall only checks that the platform binary runs and links the bin, but
pnpm exits non-zero rather than warning, and a failing install on a fresh
clone isn't something to leave lying around.

## License

MIT, as in the `LICENSE` file in this repository. That covers the site and
its writing; the bot itself stays in its own private repository, and the
legal pages under `docs/legal/` are still drafts about the bot's service,
not a license for this code.
