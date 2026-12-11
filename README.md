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
    +layout.svelte      font, global styles and every <head> tag: title, description,
                        canonical, Open Graph, JSON-LD
    +page.svelte        the page: markup, styles and the typing effect
    og-image/           the link preview picture laid out at 1200×630 (dev only)
static/                 files served as is: robots.txt (points to the sitemap),
                        sitemap.xml (one <url> per page, on https://yovellabs.com),
                        og-image.png (link preview picture, 1200×630),
                        favicon-32.png (Safari tabs),
                        apple-touch-icon.png (iPhone home screen, 180×180)
wrangler.jsonc          Cloudflare Workers config
```

## Editing content

You don't need to hunt for copy in the markup: all of it lives in `src/lib/content.ts`.

- `site`: name, main address (`url`), email, page `<title>`, meta description and the
  `tagline` on the link preview picture
- `intro`: the short text about the studio
- `services`: the "What we build" label and the list of services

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
  fine however big the ring gets, and only the part of the ring on the screen is drawn,
  so a ring that runs far off the screen costs no more than the screen itself.
  While the intro is being typed the ring "speaks" and moves more, then it calms down.
  On upright screens (phones, tablets) the ring sits in the middle of the screen instead
  and goes around the text: the page measures the text block (with the footer, which
  follows the text there) and sizes the ring so its loops never cross it. There the ring
  is an oval, twice as wide as tall, its sides running off the screen, and as tall as
  the part of the screen the browser leaves visible. Toward the top and bottom of that
  part the ring fades out, so the browser's bars never cut it off with a straight edge.
  There it does not "speak", as its loops would come closer to the text. On phones the
  text is smaller, to leave the ring room.
- Terminal effect: the intro is typed out once and a block cursor in the text color
  keeps blinking after it. The server renders the full text, so it works without JS
  and stays readable by screen readers and search engines.
- With "reduce motion" turned on in the OS, nothing moves: the text appears at once.

The main variables are in `src/app.css` (`--fg`, `--muted`, `--bg`, `--container`,
`--mono`); the dark theme overrides the colors in a `prefers-color-scheme: dark` block
there. The ring's colors, number of loops and motion are constants at the top of
`src/lib/LightRing.svelte`.

## Domains

The Worker answers on yovellabs.com (a Custom Domain). www and agency.yovellabs.com are
proxied CNAME records to it, and Cloudflare Redirect Rules (in the dashboard, not in this
repo) send them to the same path on https://yovellabs.com: www with a permanent 301,
agency with a temporary 302, so it can get its own page later. The `*.workers.dev`
address and preview URLs are turned off in `wrangler.jsonc`, so the site has no other
copies. Every page also has a canonical link to `site.url`, which covers links with
tracking parameters.

## Link previews and SEO

`src/routes/+layout.svelte` sets the title, description and canonical link, Open Graph
tags for link previews (X/Twitter reads them too, with a `summary_large_image` card) and
a schema.org `Organization` in JSON-LD. Everything comes from `site` in `content.ts`.

The preview picture, `static/og-image.png`, is a screenshot of `/og-image`, a page that
only opens in dev. After changing the name or tagline, run `pnpm run dev` and make a new
one with Chrome (macOS path):

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new \
  --user-data-dir=/tmp/og-chrome --hide-scrollbars --force-device-scale-factor=1 \
  --window-size=1200,630 --force-prefers-reduced-motion --virtual-time-budget=10000 \
  --screenshot="$PWD/static/og-image.png" http://localhost:5173/og-image
```

Reduced motion makes the ring draw one still frame, so the picture is the same every
time. Add `--force-dark-mode` for the dark version.

## Analytics

Two counters, both without cookies, so no consent banner. The layout adds them only to
the built site, never in `pnpm run dev`; an empty value in `content.ts` turns one off.

- Cloudflare Web Analytics, `site.analytics.cloudflare`. The token is in Cloudflare
  Dashboard → Web Analytics → the site → Manage site; set the site to "Enable with JS
  Snippet installation" there, so Cloudflare doesn't inject a second copy and count every
  visit twice.
- [Umami](https://umami.is) Cloud, `site.analytics.umami` (Umami → Settings → Websites).
  Its script runs only on the main address (`data-domains`), so visits to a local
  `pnpm run preview` are not counted. Clicks on the email link are counted as the
  "Email click" event (Umami → Events); copying the address is not.

## Deploying to Cloudflare

Option 1, from the terminal:

```bash
pnpm exec wrangler login
pnpm run build
pnpm exec wrangler deploy
```

The Worker has no `*.workers.dev` address (`workers_dev: false`), so it is reachable only
through its custom domain: Cloudflare Dashboard → Workers & Pages → the Worker → Settings →
Domains & Routes.

Option 2, auto-deploy from GitHub: Cloudflare Dashboard → Workers & Pages → Create →
Import a repository. Build command: `pnpm run build`, deploy command: `pnpm exec wrangler deploy`.
