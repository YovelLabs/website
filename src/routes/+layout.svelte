<script lang="ts">
	import '@fontsource-variable/inter';
	import '../app.css';
	import { dev } from '$app/env';
	import { page } from '$app/state';
	import favicon from '#lib/assets/favicon.svg';
	import { site } from '#lib';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	const canonical = $derived(new URL(page.url.pathname, site.url).href);
	// the picture shown when the link is shared; made from src/routes/og-image (see README)
	const ogImage = new URL('/og-image.png', site.url).href;

	// tells search engines who we are and how to reach us (schema.org Organization)
	const organization = {
		'@context': 'https://schema.org',
		'@type': 'Organization',
		name: site.name,
		url: site.url,
		logo: new URL('/apple-touch-icon.png', site.url).href,
		email: site.email,
		description: site.description
	};
	// `<` is escaped so the JSON can never close the script tag early
	const jsonLd =
		'<script type="application/ld+json">' +
		JSON.stringify(organization).replace(/</g, '\\u003c') +
		'</' +
		'script>';

	// Analytics, both cookie-free and only on the live site: Cloudflare Web Analytics and
	// Umami. Umami also runs only on the main address (data-domains), so a local
	// `pnpm run preview` is not counted.
	const cloudflare = site.analytics.cloudflare
		? '<script type="module" src="https://static.cloudflareinsights.com/beacon.min.js" ' +
			`data-cf-beacon='${JSON.stringify({ token: site.analytics.cloudflare })}'></` +
			'script>'
		: '';
	const umami = site.analytics.umami
		? '<script defer src="https://cloud.umami.is/script.js" ' +
			`data-website-id="${site.analytics.umami}" data-domains="${new URL(site.url).hostname}"></` +
			'script>'
		: '';
	const analytics = dev ? '' : cloudflare + umami;
</script>

<svelte:head>
	<!-- the same "YL" icon three ways: PNG for Safari, which ignores SVG icons, SVG for
	     everyone else, and a bigger PNG for the iPhone home screen -->
	<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png" />
	<link rel="icon" href={favicon} type="image/svg+xml" />
	<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
	<!-- the browser bar on phones takes the page background in either theme -->
	<meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)" />
	<meta name="theme-color" content="#0a0a0a" media="(prefers-color-scheme: dark)" />
	<title>{site.title}</title>
	<meta name="description" content={site.description} />
	<!-- the same site is also served on www and agency.yovellabs.com: this tells search
	     engines to index only the main address, so they don't count duplicates -->
	<link rel="canonical" href={canonical} />

	<!-- link previews (Open Graph): Telegram, Slack, LinkedIn, Facebook, iMessage…;
	     X/Twitter reads the same tags and only needs the card type -->
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={site.name} />
	<meta property="og:title" content={site.title} />
	<meta property="og:description" content={site.description} />
	<meta property="og:url" content={canonical} />
	<meta property="og:locale" content="en_US" />
	<meta property="og:image" content={ogImage} />
	<meta property="og:image:type" content="image/png" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content="{site.name}: {site.tagline}" />
	<meta name="twitter:card" content="summary_large_image" />

	{@html jsonLd}
	{@html analytics}
</svelte:head>

{@render children()}
