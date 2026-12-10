<script lang="ts">
	import { site, intro, services, contact } from '#lib';

	const year = new Date().getFullYear();
	const mailto = `mailto:${site.email}`;
</script>

<div class="frame">
	<header class="row bar">
		<span class="cell"></span>
		<span class="cell mono">{intro.tagline}</span>
	</header>

	<main>
		<section class="row intro">
			<div class="cell">
				<h1>{site.name}</h1>
			</div>
			<div class="cell intro-text">
				<p>{intro.text}</p>
			</div>
		</section>

		<section class="row" aria-labelledby="services">
			<h2 class="cell" id="services">{services.label}</h2>
			<ol class="cell list">
				{#each services.items as item, i (item)}
					<li><span class="mono">{String(i + 1).padStart(2, '0')}</span>{item}</li>
				{/each}
			</ol>
		</section>

		<section class="row" aria-labelledby="contact">
			<h2 class="cell" id="contact">{contact.label}</h2>
			<div class="cell contact">
				<a class="btn" href={mailto}>{contact.cta}<span aria-hidden="true">→</span></a>
				<a class="mono email" href={mailto}>{site.email}</a>
			</div>
		</section>
	</main>

	<footer class="row bar">
		<span class="cell mono">© {year} {site.name}</span>
		<span class="cell"></span>
	</footer>
</div>

<style>
	/* A centered sheet: thin guides on both sides and down the middle,
	   rows separated by hairlines that run past the sheet and fade out. */
	.frame {
		position: relative;
		display: flex;
		flex-direction: column;
		max-width: var(--frame);
		min-height: 100svh;
		margin: 0 auto;
		border-inline: 1px solid var(--line);
	}
	.frame::before {
		content: '';
		position: absolute;
		inset-block: 0;
		left: 50%;
		width: 1px;
		background: var(--line);
		pointer-events: none;
	}
	main {
		display: flex;
		flex-direction: column;
		flex: 1;
	}
	.row {
		position: relative;
		display: grid;
		grid-template-columns: 1fr 1fr;
	}
	.row::after {
		content: '';
		position: absolute;
		left: 50%;
		bottom: -1px;
		width: 100vw;
		height: 1px;
		transform: translateX(-50%);
		background: linear-gradient(
			to right,
			transparent,
			var(--line) 20%,
			var(--line) 80%,
			transparent
		);
		pointer-events: none;
	}
	footer::after {
		display: none;
	}
	.cell {
		margin: 0;
		padding: 20px;
	}

	.mono {
		font-family: var(--mono);
		font-size: 12px;
		letter-spacing: 0.02em;
		color: var(--muted);
	}
	.bar .cell {
		padding-block: 18px;
	}

	/* Intro: the name on the left, the text pinned to the bottom on the right */
	.intro {
		flex: 1 0 auto;
		min-height: 300px;
		max-height: max(300px, 55svh);
	}
	h1 {
		margin: 0;
		font-size: clamp(44px, 6.4vw, 64px);
		font-weight: 600;
		line-height: 1;
		letter-spacing: -0.045em;
	}
	.intro-text {
		display: flex;
		align-items: flex-end;
	}
	.intro-text p {
		max-width: 380px;
	}

	h2 {
		font-size: inherit;
		font-weight: 400;
	}

	/* Services: a short numbered list, one hairline per line */
	.list {
		padding: 0;
		list-style: none;
	}
	.list li {
		display: flex;
		gap: 20px;
		align-items: baseline;
		padding: 12px 20px;
	}
	.list li + li {
		border-top: 1px solid var(--line);
	}

	/* Contact */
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
		height: 40px;
		padding: 0 16px;
		border-radius: 6px;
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

	@media (max-width: 720px) {
		.frame::before {
			display: none;
		}
		.row {
			grid-template-columns: 1fr;
		}
		.cell:empty {
			display: none;
		}
		h2.cell {
			padding-bottom: 0;
			color: var(--muted);
		}
		.intro {
			min-height: 0;
		}
		.intro .cell:first-child {
			padding-top: 48px;
		}
		.intro-text {
			padding-bottom: 48px;
		}
		.list li {
			padding-inline: 20px;
		}
	}
</style>
