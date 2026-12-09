# YovelLabs: landing page

Website of YovelLabs, a studio for AI and automation for business. The site is in English.

## Stack

- [SvelteKit](https://svelte.dev/docs/kit) (Svelte 5, runes) + TypeScript
- Vite
- Deployment: Cloudflare Workers (`@sveltejs/adapter-cloudflare`, config in `wrangler.jsonc`)
- Font: Inter Variable (`@fontsource-variable/inter`)
- Prettier for formatting

## Quick start

Requires Node.js 22+.

```bash
npm install
npm run gen        # generate Cloudflare types (worker-configuration.d.ts)
npm run dev        # http://localhost:5173
```

## Scripts

| Command           | What it does                                         |
| ----------------- | ---------------------------------------------------- |
| `npm run dev`     | Dev server with hot reload                           |
| `npm run build`   | Production build into `.svelte-kit/cloudflare`       |
| `npm run preview` | Run the built site locally with Wrangler (port 4173) |
| `npm run check`   | Type check (svelte-check)                            |
| `npm run gen`     | Regenerate types after changing `wrangler.jsonc`     |
| `npm run format`  | Format code with Prettier                            |
| `npm run lint`    | Check formatting                                     |

## Structure

```
src/
  app.css               global styles, colors, buttons, section grid
  app.html              HTML template
  lib/
    content.ts          ALL site copy: hero, services, steps, products, testimonials, contacts
    index.ts            re-exports (import via '#lib')
    assets/favicon.svg  favicon
  routes/
    +layout.svelte      font, global styles, <title> and description
    +page.svelte        markup and styles for every landing section
static/                 files served as is (robots.txt, images)
wrangler.jsonc          Cloudflare Workers config
```

## Editing content

You don't need to hunt for copy in the markup: all of it lives in `src/lib/content.ts`.

- `site`: name, email, Telegram link
- `hero`: eyebrow, main headline, description
- `clients`: client list for the logo strip
- `services`: service cards (title, text, tags, gradient)
- `steps`: "How we work" steps
- `products`: products in the Labs section
- `testimonials`: testimonials (quote, name, role, result)

## Still to replace (TODO)

- [ ] Real email and Telegram in `site`
- [ ] Real clients in `clients` (ideally SVG logos in `static/logos/`)
- [ ] Real testimonials in `testimonials`, with numbers in the `result` field
- [ ] Product names and descriptions in `products`
- [ ] Open Graph image and social meta tags
- [ ] Contact form (e.g. a SvelteKit form action + Telegram bot or email)
- [ ] Analytics (Cloudflare Web Analytics)

## Design

Reference: ElevenLabs style. White background, large black type with tight
letter spacing, lots of whitespace. Color appears only in soft pastel
gradients (lavender, pink, peach, light blue, mint). The main variables
are in `src/app.css` (`--fg`, `--muted`, `--line`, `--soft`, `--radius`).

## Deploying to Cloudflare

Option 1, from the terminal:

```bash
npx wrangler login
npm run build
npx wrangler deploy
```

The site will be available at `https://yovellabs.<your-account>.workers.dev`. To add a custom
domain, go to Cloudflare Dashboard → Workers & Pages → yovellabs → Settings → Domains & Routes.

Option 2, auto-deploy from GitHub: Cloudflare Dashboard → Workers & Pages → Create →
Import a repository. Build command: `npm run build`, deploy command: `npx wrangler deploy`.
