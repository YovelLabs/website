<!--
	The link preview picture, laid out at exactly 1200×630: the name, the tagline and
	the ring on the right edge, like the site. It is not part of the site (it only opens
	in dev); static/og-image.png is a screenshot of it, see the README.
-->
<script lang="ts">
	import { site } from '#lib';
	import LightRing from '#lib/LightRing.svelte';
</script>

<svelte:head>
	<meta name="robots" content="noindex" />
</svelte:head>

<div class="og">
	<div class="ring"><LightRing /></div>
	<div class="text">
		<h1>{site.name}</h1>
		<p>{site.tagline}</p>
	</div>
	<p class="url">{new URL(site.url).host}</p>
</div>

<style>
	.og {
		position: fixed;
		top: 0;
		left: 0;
		width: 1200px;
		height: 630px;
		overflow: hidden;
		background: var(--bg);
		color: var(--fg);
	}
	/* centred on the right edge, so only its left half shows */
	.ring {
		position: absolute;
		top: 50%;
		left: 1200px;
		width: 800px;
		transform: translate(-50%, -50%);
	}
	.text {
		position: absolute;
		top: 50%;
		left: 88px;
		transform: translateY(-50%);
	}
	h1 {
		font-size: 112px;
		font-weight: 600;
		line-height: 1;
		letter-spacing: -0.045em;
	}
	.text p {
		max-width: 15em;
		margin-top: 32px;
		font-size: 40px;
		line-height: 1.3;
	}
	.url {
		position: absolute;
		bottom: 64px;
		left: 88px;
		font-family: var(--mono);
		font-size: 24px;
		letter-spacing: 0.02em;
		color: var(--muted);
	}
</style>
