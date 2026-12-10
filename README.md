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
  app.css               design tokens (colors, fonts), resets, paper-grain background
  app.html              HTML template
  lib/
    content.ts          ALL site copy: name, email, intro, services, contact
    index.ts            re-exports (import via '#lib')
    assets/favicon.svg  favicon
  routes/
    +layout.svelte      font, global styles, <title> and description
    +page.svelte        the page: markup and styles
static/                 files served as is (robots.txt)
wrangler.jsonc          Cloudflare Workers config
```

## Editing content

You don't need to hunt for copy in the markup: all of it lives in `src/lib/content.ts`.

- `site`: name, email, page `<title>` and meta description
- `intro`: the tagline in the top bar and the short text about the studio
- `services`: the "What we do" label and the list of services
- `contact`: the "Contact" label and the button text (the button opens `mailto:` with `site.email`)

## Still to replace (TODO)

- [ ] Real email in `site.email`
- [ ] Open Graph image and social meta tags
- [ ] Analytics (Cloudflare Web Analytics)

## Design

Inspired by the minimalism of [Orbit by Linear](https://orbit.linear.app/): one screen,
an off-white background with a faint paper grain, a centered sheet split into two
columns by thin guide lines, and hairlines between rows that fade out past the sheet.
The name is the only large element; everything else is small text, with monospace
for secondary details. No color: dark grey type and one dark button.
The main variables are in `src/app.css` (`--fg`, `--muted`, `--line`, `--bg`, `--frame`, `--mono`).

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
