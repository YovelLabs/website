<script lang="ts">
	import { onMount } from 'svelte';
	import { site, intro, services, contact } from '#lib';
	import LightRing from '#lib/LightRing.svelte';

	const year = new Date().getFullYear();
	const mailto = `mailto:${site.email}`;

	// Terminal effect: the intro is typed out once, then the cursor keeps blinking.
	// The server renders the full text, so the page works and reads fine without JS.
	let typed = $state(intro.text);
	let live = $state(false); // JS has taken over the text
	let typing = $state(false);

	onMount(() => {
		live = true;
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		const text = intro.text;
		// When each character appears, in ms from the start, with a little jitter.
		const at: number[] = [];
		let t = 600;
		for (let i = 0; i < text.length; i++) {
			t += 18 + Math.random() * 36;
			at.push(t);
		}

		typed = '';
		typing = true;
		// Animation frames don't run in hidden tabs, so typing starts only
		// once the page is actually visible.
		let start: number | undefined;
		let frame = requestAnimationFrame(function step(now) {
			start ??= now;
			let n = typed.length;
			while (n < text.length && at[n] <= now - start) n++;
			if (n !== typed.length) typed = text.slice(0, n);
			if (n < text.length) frame = requestAnimationFrame(step);
			else typing = false;
		});
		return () => cancelAnimationFrame(frame);
	});
</script>

<!-- a page-sized ring centred on the right edge, so only its left half shows;
     it "speaks" while the intro is being typed -->
<div class="sky">
	<div class="visual"><LightRing active={typing} /></div>
</div>

<div class="page">
	<main class="hero">
		<div class="card">
			<header>
				<h1>{site.name}</h1>
				<!-- the transparent copy keeps the paragraph's size and stays readable
				     by screen readers; the typed copy is drawn on top of it -->
				<p class="intro">
					<span class="ghost">{intro.text}</span>
					<span class={{ typed: true, live, typing }} aria-hidden="true">
						{typed}<span class="cursor"></span>
					</span>
				</p>
			</header>

			<section aria-labelledby="services">
				<h2 id="services">{services.label}</h2>
				<ol class="list">
					{#each services.items as item, i (item)}
						<li><span class="mono">{String(i + 1).padStart(2, '0')}</span>{item}</li>
					{/each}
				</ol>
			</section>

			<div class="contact">
				<a class="btn" href={mailto}>{contact.cta}<span aria-hidden="true">→</span></a>
				<a class="mono email" href={mailto}>{site.email}</a>
			</div>
		</div>
	</main>

	<footer class="mono">© {year} {site.name}</footer>
</div>

<style>
	.sky {
		position: fixed;
		inset: 0;
		z-index: -1;
		overflow: hidden;
		pointer-events: none;
	}
	.visual {
		position: absolute;
		top: 50%;
		right: 0;
		width: min(115svh, 130vw);
		transform: translate(50%, -50%);
	}
	/* A wide centered container, everything on its left edge. */
	.page {
		display: grid;
		grid-template-rows: 1fr auto;
		width: min(100% - 40px, var(--container));
		min-height: 100svh;
		margin-inline: auto;
		padding-block: 48px 24px;
	}

	/* tall screens (phones, tablets upright): the ring is centred on the top edge instead,
	   so its lower half hangs over the page like an arch, and the text starts below it */
	@media (max-aspect-ratio: 1/1) {
		.sky {
			--ring: min(120vw, 640px);
		}
		.visual {
			top: 0;
			right: auto;
			left: 50%;
			width: var(--ring);
			transform: translate(-50%, -50%);
		}
		.page {
			padding-top: calc(min(120vw, 640px) * 0.36 + 16px);
		}
	}
	.hero {
		align-self: center;
	}
	.card {
		display: flex;
		flex-direction: column;
		gap: 40px;
	}

	h1 {
		font-size: clamp(44px, 7vw, 68px);
		font-weight: 600;
		line-height: 1;
		letter-spacing: -0.045em;
	}

	/* Intro with the typing effect */
	.intro {
		position: relative;
		max-width: 30em;
		margin-top: 24px;
		font-size: 20px;
		line-height: 1.5;
	}
	.ghost {
		color: transparent;
	}
	.typed {
		position: absolute;
		inset: 0;
		pointer-events: none;
	}
	:global(html.js) .typed:not(.live) {
		visibility: hidden;
	}
	.cursor {
		display: inline-block;
		width: 0.5em;
		height: 1.15em;
		margin-left: 2px;
		vertical-align: -0.2em;
		border-radius: 1px;
		background: linear-gradient(180deg, var(--accent-from), var(--accent-to));
		animation: blink 1.1s steps(1) infinite;
	}
	.typing .cursor {
		animation: none;
	}
	@keyframes blink {
		50% {
			opacity: 0;
		}
	}

	h2 {
		margin-bottom: 12px;
		font-size: inherit;
		font-weight: 400;
		color: var(--muted);
	}
	.list {
		display: flex;
		flex-direction: column;
		gap: 8px;
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.list li {
		display: flex;
		gap: 16px;
		align-items: baseline;
	}

	.mono {
		font-family: var(--mono);
		font-size: 13px;
		letter-spacing: 0.02em;
		color: var(--muted);
	}

	.contact {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 12px 20px;
	}
	.btn {
		display: inline-flex;
		align-items: center;
		gap: 10px;
		height: 44px;
		padding: 0 20px;
		border-radius: 999px;
		background: var(--fg);
		color: var(--bg);
		font-weight: 500;
		text-decoration: none;
		transition: background 0.15s ease;
	}
	.btn span {
		transition: transform 0.15s ease;
	}
	.btn:hover {
		background: #000;
	}
	.btn:hover span {
		transform: translateX(3px);
	}
	.btn:focus-visible,
	.email:focus-visible {
		outline: 2px solid var(--fg);
		outline-offset: 3px;
	}
	.email {
		text-underline-offset: 3px;
	}
	.email:hover {
		color: var(--fg);
	}

	footer {
		padding-top: 48px;
	}

	@media (prefers-reduced-motion: reduce) {
		.cursor {
			animation: none;
		}
	}
</style>
