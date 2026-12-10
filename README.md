# YovelLabs website

A one-page business card for YovelLabs, a studio for AI and automation for business:
who we are, what we do and how to reach us by email. The site is in English.

## Stack

- [SvelteKit](https://svelte.dev/docs/kit) (Svelte 5, runes) + TypeScript
- Vite
- Deployment: Cloudflare Workers (`@sveltejs/adapter-cloudflare`, config in `wrangler.jsonc`)
- Font: Inter Variable (`@fontsource-variable/inter`)
- Prettier for formatting

## Quick start

Requires Node.js 22+ and pnpm (the version is pinned in the `packageManager` field of `package.json`).

```bash
pnpm install
pnpm run gen       # generate Cloudflare types (worker-configuration.d.ts)
pnpm run dev       # http://localhost:5173
```

## Scripts

| Command            | What it does                                         |
| ------------------ | ---------------------------------------------------- |
| `pnpm run dev`     | Dev server with hot reload                           |
| `pnpm run build`   | Production build into `.svelte-kit/cloudflare`       |
| `pnpm run preview` | Run the built site locally with Wrangler (port 4173) |
| `pnpm run check`   | Type check (svelte-check)                            |
| `pnpm run gen`     | Regenerate types after changing `wrangler.jsonc`     |
| `pnpm run format`  | Format code with Prettier                            |
| `pnpm run lint`    | Check formatting                                     |

## Structure

```
src/
  app.css               design tokens (colors, fonts) and resets
  app.html              HTML template (adds the `js` class the typing effect relies on)
  lib/
    content.ts          ALL site copy: name, email, intro, services
    index.ts            re-exports (import via '#lib')
    LightRing.svelte    the animated ring of light (canvas)
    assets/favicon.svg  favicon: "YL" in Inter Bold, black on white
  routes/
    +layout.svelte      font, global styles, <title>, description and canonical link
    +page.svelte        the page: markup, styles and the typing effect
static/                 files served as is: robots.txt (points to the sitemap),
                        sitemap.xml (one <url> per page, on https://yovellabs.com),
                        favicon-32.png (Safari tabs),
                        apple-touch-icon.png (iPhone home screen, 180×180)
wrangler.jsonc          Cloudflare Workers config
```

## Editing content

You don't need to hunt for copy in the markup: all of it lives in `src/lib/content.ts`.

- `site`: name, main address (`url`), email, page `<title>` and meta description
- `intro`: the short text about the studio
- `services`: the "What we build" label and the list of services

## Still to replace (TODO)

- [ ] Real email in `site.email`
- [ ] Open Graph image and social meta tags
- [ ] Analytics (Cloudflare Web Analytics)

## Design

Minimal, one screen. The layout idea comes from [Orbit by Linear](https://orbit.linear.app/),
the ring of light from voice-assistant UIs like [Voice ring](https://libraries.dev/voice-ring)
(our own canvas implementation, no dependencies).

- The page follows the system theme: dark text on white in light mode, light text on
  near-black in dark mode, where the ring glows like neon. The browser bar on phones
  takes the page color.
- A wide centered container, everything aligned to its left edge.
  Three evenly spaced groups answer who we are, what we do and how to get in touch.
  No lines or boxes.
- The name is the only large element; monospace is used for secondary details.
- A page-sized ring of light sits behind the page, centred on its right edge, so only its
  left half shows. Four wobbly loops are drawn like neon tubes, with a spectrum gradient
  along the ring (pink, peach, violet, blue), a thin white core with glints travelling
  around it, a soft glow right around the lines and a wide halo behind. The lines stay
  fine however big the ring gets.
  While the intro is being typed the ring "speaks" and moves more, then it calms down.
  On upright screens (phones, tablets) the ring is centred on the top edge instead, so
  its lower half hangs over the page like an arch, and the text starts below it.
- Terminal effect: the intro is typed out once and a block cursor in the text color
  keeps blinking after it. The server renders the full text, so it works without JS
  and stays readable by screen readers and search engines.
- With "reduce motion" turned on in the OS, nothing moves: the text appears at once.

The main variables are in `src/app.css` (`--fg`, `--muted`, `--bg`, `--container`,
`--mono`); the dark theme overrides the colors in a `prefers-color-scheme: dark` block
there. The ring's colors, number of loops and motion are constants at the top of
`src/lib/LightRing.svelte`.

## Domains

The Worker answers on yovellabs.com, www.yovellabs.com and agency.yovellabs.com. Every
page has a canonical link to the same path on `site.url` (https://yovellabs.com), so
search engines index only the main address and don't flag the others as duplicates.

## Deploying to Cloudflare

Option 1, from the terminal:

```bash
pnpm exec wrangler login
pnpm run build
pnpm exec wrangler deploy
```

The site will be available at `https://yovellabs.<your-account>.workers.dev`. To add a custom
domain, go to Cloudflare Dashboard → Workers & Pages → yovellabs → Settings → Domains & Routes.

Option 2, auto-deploy from GitHub: Cloudflare Dashboard → Workers & Pages → Create →
Import a repository. Build command: `pnpm run build`, deploy command: `pnpm exec wrangler deploy`.
