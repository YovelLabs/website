<script lang="ts">
	import { onMount } from 'svelte';
	import { site, intro, services } from '#lib';
	import LightRing, { INNER_REACH, OUTER_REACH } from '#lib/LightRing.svelte';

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

	// On tall screens the ring sits in the middle of the screen, behind the text: an oval,
	// twice as wide as tall, its sides running off the screen. It is as tall as the visible
	// screen allows (phone browsers keep a good part of it for their bars), but never so
	// small that its loops would cross the text block (card and footer). There the ring
	// stays idle while the intro is typed, so its loops keep that distance.
	const GAP = 16; // between the text and the loops, for the glow
	const EDGE = 20; // between the loops and the top and bottom of the screen
	const STRETCH = 2; // the oval's width to height

	let sky: HTMLDivElement;
	let card: HTMLDivElement;
	let footer: HTMLElement;
	let tallScreen = $state(false);

	onMount(() => {
		const tall = matchMedia('(max-aspect-ratio: 1/1)');
		const fit = () => {
			tallScreen = tall.matches;
			if (!tall.matches) return sky.style.removeProperty('--ring');
			const boxes = [card, footer].map((el) => el.getBoundingClientRect());
			const cx = sky.clientWidth / 2;
			const cy = sky.clientHeight / 2 - scrollY;
			// half the size of the space to keep clear: the text block around the centre
			const dx = Math.max(...boxes.map((b) => Math.max(cx - b.left, b.right - cx))) + GAP;
			const dy = Math.max(...boxes.map((b) => Math.max(cy - b.top, b.bottom - cy))) + GAP;

			// The inner edge of the loops is an ellipse: `inner` from the centre up and down,
			// STRETCH times that sideways. The text fits inside it when its corner does.
			const fits = ((sky.clientHeight / 2 - EDGE) / OUTER_REACH) * INNER_REACH;
			const inner = Math.max(fits, Math.hypot(dx / STRETCH, dy));
			sky.style.setProperty('--ring', `${Math.round((inner / INNER_REACH) * STRETCH)}px`);
		};
		const observer = new ResizeObserver(fit);
		for (const el of [sky, card, footer]) observer.observe(el);
		tall.addEventListener('change', fit);
		fit(); // right away, so the ring never starts out "speaking" on a tall screen
		return () => {
			observer.disconnect();
			tall.removeEventListener('change', fit);
		};
	});
</script>

<!-- a page-sized ring centred on the right edge, so only its left half shows; it "speaks"
     while the intro is being typed. On tall screens it sits in the middle, around the text. -->
<div class="sky" bind:this={sky}>
	<div class="visual">
		<LightRing active={typing && !tallScreen} aspect={tallScreen ? STRETCH : 1} />
	</div>
</div>

<div class="page">
	<main class="hero">
		<div class="card" bind:this={card}>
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
				<!-- data-umami-event: Umami counts each click as the "Email click" event -->
				<a class="mono email" href={mailto} data-umami-event="Email click">{site.email}</a>
			</div>
		</div>
	</main>

	<footer class="mono" bind:this={footer}>© {year} {site.name}</footer>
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

	/* tall screens (phones, tablets upright): the ring sits in the middle of the screen,
	   wider than it, and goes around the text: the script sets --ring (and the ring's
	   shape) from the text block and the screen height. The footer follows the text, so
	   the whole block stays compact. */
	@media (max-aspect-ratio: 1/1) {
		/* the ring fades out toward the top and bottom of the screen, instead of being cut
		   off there by a straight edge (phone browsers keep their bars there) */
		.sky {
			mask-image: linear-gradient(transparent, #000 48px, #000 calc(100% - 48px), transparent);
		}
		.visual {
			right: auto;
			left: 50%;
			width: var(--ring, min(250vw, 130svh));
			transform: translate(-50%, -50%);
		}
		.page {
			grid-template-rows: auto auto;
			align-content: center;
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
		background: var(--fg);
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

	/* phones upright: smaller text, so the block fits inside a ring that still shows */
	@media (max-aspect-ratio: 1/1) and (max-width: 600px) {
		.card {
			gap: 20px;
		}
		h1 {
			font-size: 30px;
		}
		.intro {
			margin-top: 10px;
			font-size: 15px;
			line-height: 1.45;
		}
		h2 {
			margin-bottom: 6px;
		}
		h2,
		.list {
			font-size: 14px;
			line-height: 1.4;
		}
		.list {
			gap: 4px;
		}
		.list li {
			gap: 12px;
		}
		.mono {
			font-size: 11px;
		}
		footer {
			padding-top: 20px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.cursor {
			animation: none;
		}
	}
</style>
