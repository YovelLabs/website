<script lang="ts">
	import '@fontsource-variable/inter';
	import '../app.css';
	import { page } from '$app/state';
	import favicon from '#lib/assets/favicon.svg';
	import { site } from '#lib';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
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
	<link rel="canonical" href={new URL(page.url.pathname, site.url).href} />
</svelte:head>

{@render children()}
