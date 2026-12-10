<script lang="ts">
	import '@fontsource-variable/inter';
	import '../app.css';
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
	<title>{site.title}</title>
	<meta name="description" content={site.description} />
</svelte:head>

{@render children()}
