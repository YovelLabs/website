<script lang="ts">
	import { site, hero, clients, services, steps, products, testimonials } from '#lib';

	const nav = [
		{ href: '#services', label: 'Services' },
		{ href: '#process', label: 'Process' },
		{ href: '#labs', label: 'Labs' },
		{ href: '#clients', label: 'Clients' }
	];
</script>

<header class="nav">
	<div class="container nav-inner">
		<a href="/" class="logo"><span class="logo-dot"></span>{site.name}</a>
		<nav>
			{#each nav as item (item.href)}
				<a href={item.href}>{item.label}</a>
			{/each}
		</nav>
		<a href="#contact" class="btn btn-dark nav-cta">Discuss a project</a>
	</div>
</header>

<main>
	<!-- Hero -->
	<section class="hero">
		<div class="orbs" aria-hidden="true">
			<span class="orb o1"></span><span class="orb o2"></span><span class="orb o3"></span>
		</div>
		<div class="container hero-inner">
			<span class="eyebrow">{hero.eyebrow}</span>
			<h1>{hero.title}</h1>
			<p class="lead">{hero.subtitle}</p>
			<div class="hero-ctas">
				<a href="#contact" class="btn btn-dark">Discuss a project</a>
				<a href="#services" class="btn btn-light">What we do</a>
			</div>
		</div>
	</section>

	<!-- Clients strip -->
	<section class="logos">
		<div class="container">
			<p class="logos-label">Trusted by growing businesses</p>
			<div class="logos-row">
				{#each clients as c (c)}<span>{c}</span>{/each}
			</div>
		</div>
	</section>

	<!-- Services -->
	<section id="services" class="section">
		<div class="container">
			<div class="section-head">
				<div>
					<span class="eyebrow">Services</span>
					<h2>One studio for AI, automation and growth.</h2>
				</div>
				<p>
					Start with one task or hand us the whole stack. Every tool serves one goal: less routine,
					more revenue.
				</p>
			</div>
			<div class="services">
				{#each services as s (s.title)}
					<article class="card">
						<div class="card-art" style:background={s.gradient}></div>
						<div class="card-body">
							<h3>{s.title}</h3>
							<p>{s.text}</p>
							<ul class="tags">
								{#each s.tags as t (t)}<li>{t}</li>{/each}
							</ul>
						</div>
					</article>
				{/each}
			</div>
		</div>
	</section>

	<!-- Process -->
	<section id="process" class="section soft">
		<div class="container">
			<div class="section-head">
				<div>
					<span class="eyebrow">How we work</span>
					<h2>From first call to results in three steps.</h2>
				</div>
			</div>
			<div class="steps">
				{#each steps as st (st.n)}
					<div class="step">
						<span class="step-n">{st.n}</span>
						<h3>{st.title}</h3>
						<p>{st.text}</p>
					</div>
				{/each}
			</div>
		</div>
	</section>

	<!-- Labs -->
	<section id="labs" class="section">
		<div class="container">
			<div class="section-head">
				<div>
					<span class="eyebrow">Labs</span>
					<h2>We also build our own products.</h2>
				</div>
				<p>
					Ideas we test with clients become products anyone can subscribe to. Here is what is in the
					lab.
				</p>
			</div>
			<div class="products">
				{#each products as p (p.name)}
					<article class="product">
						<div class="product-orb" style:background={p.gradient}></div>
						<span class="badge">Coming soon</span>
						<h3>{p.name}</h3>
						<p>{p.text}</p>
					</article>
				{/each}
			</div>
		</div>
	</section>

	<!-- Testimonials -->
	<section id="clients" class="section soft">
		<div class="container">
			<div class="section-head">
				<div>
					<span class="eyebrow">Clients</span>
					<h2>What clients say.</h2>
				</div>
			</div>
			<div class="quotes">
				{#each testimonials as q, i (i)}
					<figure class="quote">
						<span class="result">{q.result}</span>
						<blockquote>“{q.quote}”</blockquote>
						<figcaption>
							<span class="avatar" aria-hidden="true">{q.name[0]}</span>
							<span><strong>{q.name}</strong><small>{q.role}</small></span>
						</figcaption>
					</figure>
				{/each}
			</div>
		</div>
	</section>

	<!-- Contact -->
	<section id="contact" class="section">
		<div class="container">
			<div class="cta">
				<div class="cta-bg" aria-hidden="true"></div>
				<span class="eyebrow">Contact</span>
				<h2>Got a process that eats your time? Let's talk.</h2>
				<p>
					Tell us about your business. We reply within one working day with ideas and a rough
					estimate.
				</p>
				<div class="hero-ctas">
					<a href="mailto:{site.email}" class="btn btn-dark">{site.email}</a>
					<a href={site.telegram} class="btn btn-light" target="_blank" rel="noopener">
						Message on Telegram
					</a>
				</div>
			</div>
		</div>
	</section>
</main>

<footer class="footer">
	<div class="container footer-inner">
		<a href="/" class="logo"><span class="logo-dot"></span>{site.name}</a>
		<span>© {new Date().getFullYear()} YovelLabs. All rights reserved.</span>
	</div>
</footer>

<style>
	/* Nav */
	.nav {
		position: sticky;
		top: 0;
		z-index: 10;
		background: rgba(255, 255, 255, 0.8);
		backdrop-filter: blur(12px);
		border-bottom: 1px solid var(--line);
	}
	.nav-inner {
		display: flex;
		align-items: center;
		justify-content: space-between;
		height: 68px;
	}
	.logo {
		display: inline-flex;
		align-items: center;
		gap: 10px;
		font-weight: 650;
		font-size: 18px;
		letter-spacing: -0.02em;
	}
	.logo-dot {
		width: 22px;
		height: 22px;
		border-radius: 50%;
		background: conic-gradient(from 200deg, #c9b8ff, #ffb3e6, #ffd6b8, #b9f5d8, #a8e6ff, #c9b8ff);
	}
	nav {
		display: flex;
		gap: 32px;
		font-size: 15px;
		color: var(--muted);
	}
	nav a:hover {
		color: var(--fg);
	}
	.nav-cta {
		height: 38px;
		font-size: 14px;
	}

	/* Hero */
	.hero {
		position: relative;
		overflow: hidden;
		padding: 140px 0 120px;
	}
	.hero-inner {
		position: relative;
		text-align: center;
		display: flex;
		flex-direction: column;
		align-items: center;
	}
	.hero h1 {
		font-size: clamp(44px, 7.2vw, 92px);
		line-height: 0.98;
		letter-spacing: -0.045em;
		font-weight: 600;
		max-width: 1000px;
		margin: 20px 0 28px;
	}
	.lead {
		font-size: clamp(17px, 1.6vw, 20px);
		line-height: 1.5;
		color: var(--muted);
		max-width: 620px;
	}
	.hero-ctas {
		display: flex;
		gap: 12px;
		margin-top: 40px;
		flex-wrap: wrap;
		justify-content: center;
	}
	.orbs {
		position: absolute;
		inset: 0;
		filter: blur(70px);
		opacity: 0.55;
		mask-image: linear-gradient(to bottom, #000 60%, transparent);
		-webkit-mask-image: linear-gradient(to bottom, #000 60%, transparent);
	}
	.orb {
		position: absolute;
		border-radius: 50%;
		animation: float 18s ease-in-out infinite alternate;
	}
	.o1 {
		width: 520px;
		height: 520px;
		background: #d8c8ff;
		left: -120px;
		top: -80px;
	}
	.o2 {
		width: 460px;
		height: 460px;
		background: #ffc6e8;
		right: -100px;
		top: 40px;
		animation-delay: -6s;
	}
	.o3 {
		width: 420px;
		height: 420px;
		background: #c2efff;
		left: 35%;
		bottom: -260px;
		animation-delay: -12s;
	}
	@keyframes float {
		to {
			transform: translate(60px, 40px) scale(1.08);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.orb {
			animation: none;
		}
	}

	/* Logos */
	.logos {
		padding: 8px 0 40px;
	}
	.logos-label {
		text-align: center;
		font-size: 13px;
		color: var(--muted);
		margin-bottom: 24px;
	}
	.logos-row {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 20px 56px;
		font-size: 20px;
		font-weight: 600;
		letter-spacing: -0.02em;
		color: #b5b5b5;
	}

	/* Services */
	.services {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 20px;
	}
	.card {
		border: 1px solid var(--line);
		border-radius: var(--radius);
		overflow: hidden;
		background: #fff;
		transition:
			transform 0.2s ease,
			box-shadow 0.2s ease;
	}
	.card:hover {
		transform: translateY(-3px);
		box-shadow: 0 20px 50px -24px rgba(0, 0, 0, 0.18);
	}
	.card-art {
		height: 180px;
	}
	.card-body {
		padding: 28px;
	}
	.card h3,
	.product h3,
	.step h3 {
		font-size: 22px;
		font-weight: 600;
		letter-spacing: -0.02em;
		margin-bottom: 10px;
	}
	.card p,
	.product p,
	.step p {
		color: var(--muted);
		line-height: 1.55;
		font-size: 16px;
	}
	.tags {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
		list-style: none;
		padding: 0;
		margin: 20px 0 0;
	}
	.tags li {
		font-size: 13px;
		padding: 6px 12px;
		border-radius: 999px;
		background: var(--soft);
	}

	/* Process */
	.soft {
		background: var(--soft);
	}
	.steps {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 20px;
	}
	.step {
		background: #fff;
		border-radius: var(--radius);
		padding: 32px;
	}
	.step-n {
		display: inline-block;
		font-size: 14px;
		font-weight: 600;
		margin-bottom: 48px;
		background: linear-gradient(90deg, #9b7bff, #ff6fb5);
		-webkit-background-clip: text;
		background-clip: text;
		color: transparent;
	}

	/* Labs */
	.products {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 20px;
	}
	.product {
		position: relative;
		border: 1px solid var(--line);
		border-radius: var(--radius);
		padding: 28px;
	}
	.product-orb {
		width: 72px;
		height: 72px;
		border-radius: 50%;
		margin-bottom: 56px;
	}
	.badge {
		position: absolute;
		top: 28px;
		right: 28px;
		font-size: 12px;
		font-weight: 500;
		padding: 5px 10px;
		border-radius: 999px;
		border: 1px solid var(--line);
		color: var(--muted);
	}

	/* Testimonials */
	.quotes {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 20px;
	}
	.quote {
		margin: 0;
		background: #fff;
		border-radius: var(--radius);
		padding: 32px;
		display: flex;
		flex-direction: column;
		gap: 24px;
	}
	.result {
		align-self: flex-start;
		font-size: 13px;
		font-weight: 600;
		padding: 6px 12px;
		border-radius: 999px;
		background: linear-gradient(90deg, #efe8ff, #ffe8f4);
	}
	blockquote {
		margin: 0;
		font-size: 18px;
		line-height: 1.5;
		letter-spacing: -0.01em;
		flex: 1;
	}
	figcaption {
		display: flex;
		align-items: center;
		gap: 12px;
	}
	figcaption strong {
		display: block;
		font-size: 15px;
	}
	figcaption small {
		color: var(--muted);
		font-size: 14px;
	}
	.avatar {
		width: 40px;
		height: 40px;
		border-radius: 50%;
		display: grid;
		place-items: center;
		font-weight: 600;
		background: linear-gradient(135deg, #c9b8ff, #a8e6ff);
	}

	/* Contact */
	.cta {
		position: relative;
		overflow: hidden;
		border-radius: 32px;
		padding: 96px 32px;
		text-align: center;
		display: flex;
		flex-direction: column;
		align-items: center;
		isolation: isolate;
	}
	.cta-bg {
		position: absolute;
		inset: 0;
		z-index: -1;
		background:
			radial-gradient(circle at 15% 20%, #e3d8ff 0, transparent 45%),
			radial-gradient(circle at 85% 30%, #ffd9ee 0, transparent 45%),
			radial-gradient(circle at 50% 100%, #d4f4ff 0, transparent 55%), #fafafa;
	}
	.cta h2 {
		font-size: clamp(34px, 5vw, 60px);
		line-height: 1.02;
		letter-spacing: -0.04em;
		font-weight: 600;
		max-width: 760px;
		margin: 16px 0 20px;
	}
	.cta p {
		color: var(--muted);
		font-size: 18px;
		line-height: 1.5;
		max-width: 520px;
	}

	/* Footer */
	.footer {
		border-top: 1px solid var(--line);
		padding: 32px 0;
		font-size: 14px;
		color: var(--muted);
	}
	.footer-inner {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 16px;
		flex-wrap: wrap;
	}
	.footer .logo {
		color: var(--fg);
		font-size: 16px;
	}

	@media (max-width: 900px) {
		nav {
			display: none;
		}
		.services,
		.steps,
		.products,
		.quotes {
			grid-template-columns: 1fr;
		}
		.hero {
			padding: 96px 0 80px;
		}
	}
</style>
