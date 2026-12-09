<script lang="ts">
	import '@fontsource-variable/inter';
	import '../app.css';
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>YovelLabs: AI & automation studio</title>
	<meta
		name="description"
		content="YovelLabs builds AI assistants, business automation, websites and ad campaigns that save time and bring customers."
	/>
</svelte:head>

{@render children()}
