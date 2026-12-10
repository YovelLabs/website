<!--
	A ring of light: a few wobbly loops drawn like neon tubes, with a spectrum
	gradient along the ring, a thin white core with travelling glints, a soft glow
	right around the lines and a wide halo behind. `active` makes the loops move
	more, as if the ring is speaking; otherwise it idles quietly. `aspect` (width
	to height) above 1 stretches the ring sideways into an oval; the lines keep
	their width.
-->
<script module lang="ts">
	// How close to the centre and how far from it the loops go while idle (not `active`), as
	// a share of the ring's height, measured over a couple of minutes of motion (0.246 and
	// 0.366, rounded outward). Text kept inside INNER_REACH is never crossed by a line.
	// Speaking, they go from 0.22 to 0.4. An oval ring is stretched sideways by `aspect`.
	export const INNER_REACH = 0.24;
	export const OUTER_REACH = 0.37;
</script>

<script lang="ts">
	import { onMount } from 'svelte';

	let { active = false, aspect = 1 }: { active?: boolean; aspect?: number } = $props();

	let wrap: HTMLDivElement;
	let ringCanvas: HTMLCanvasElement;
	let glowCanvas: HTMLCanvasElement;
	let haloCanvas: HTMLCanvasElement;

	const TAU = Math.PI * 2;
	const LOOPS = 4;
	const STEPS = 120;
	// spectrum around the ring, starting and ending on the same colour
	const SPECTRUM = ['#ff5fc8', '#ff9f6b', '#ff6fd0', '#8f6bff', '#45b4ff', '#a86bff', '#ff5fc8'];
	// the white core of each line: bright glints that travel around the ring
	const GLINTS = [0.85, 0.15, 0.7, 0.1, 0.85].map((a) => `rgb(255 255 255 / ${a})`);
	// most pixels per canvas side: a huge ring (on phones) stays light on memory, while
	// desktop rings (up to about 1500px) keep their full resolution
	const MAX_CANVAS = 3072;

	onMount(() => {
		const ring = ringCanvas.getContext('2d');
		const glow = glowCanvas.getContext('2d');
		const halo = haloCanvas.getContext('2d');
		if (!ring || !glow || !halo) return;

		const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
		// size: the ring's height, which sets its radius and line widths; a wider box
		// (width > size) stretches it sideways
		let size = 0;
		let width = 0;
		let dpr = 1;
		let level = active ? 1 : 0.3; // how "loud" the ring is, eased toward its target

		const gradient = (ctx: CanvasRenderingContext2D, colors: string[], turn: number) => {
			const g =
				typeof ctx.createConicGradient === 'function'
					? ctx.createConicGradient(turn, width / 2, size / 2)
					: ctx.createLinearGradient(0, 0, width, size);
			colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color));
			return g;
		};

		const stroke = (
			ctx: CanvasRenderingContext2D,
			paths: Path2D[],
			width: number,
			alpha: number,
			style: CanvasGradient
		) => {
			ctx.lineWidth = width;
			ctx.globalAlpha = alpha;
			ctx.strokeStyle = style;
			for (const path of paths) ctx.stroke(path);
		};

		const loops = (t: number) => {
			const cx = width / 2;
			const cy = size / 2;
			const stretch = width / size;
			const radius = size * 0.34;
			const amp = 0.025 + 0.045 * level;
			const drift = size * 0.014 * level;
			const paths: Path2D[] = [];

			for (let k = 0; k < LOOPS; k++) {
				const path = new Path2D();
				const tilt = (k * Math.PI) / LOOPS + t * (0.12 + k * 0.025);
				const squash = 0.86 + 0.08 * Math.sin(t * 0.5 + k * 1.3);
				const ox = Math.sin(t * 0.7 + k * 2.1) * drift;
				const oy = Math.cos(t * 0.6 + k * 1.7) * drift;
				const cos = Math.cos(tilt);
				const sin = Math.sin(tilt);

				for (let i = 0; i <= STEPS; i++) {
					const a = (i / STEPS) * TAU;
					const wobble =
						Math.sin(3 * a + t * 1.4 + k * 1.9) + 0.6 * Math.sin(5 * a - t * 1.1 + k * 0.7);
					const r = radius * (1 + amp * wobble);
					const x = r * Math.cos(a);
					const y = r * Math.sin(a) * squash;
					// the whole loop, drift included, is stretched sideways
					const px = cx + (ox + x * cos - y * sin) * stretch;
					const py = cy + oy + x * sin + y * cos;
					if (i === 0) path.moveTo(px, py);
					else path.lineTo(px, py);
				}
				path.closePath();
				paths.push(path);
			}
			return paths;
		};

		// Three layers, back to front: a wide halo and a tight glow (both blurred by CSS),
		// then the crisp line: spectrum colour with white glints on top.
		const draw = (t: number) => {
			level += ((active ? 1 : 0.3) - level) * 0.03;
			const paths = loops(t);
			const w = lineScale();
			const turn = t * 0.25;

			for (const ctx of [halo, glow, ring]) {
				ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
				ctx.clearRect(0, 0, width, size);
			}
			stroke(halo, paths, 12 * w, 0.45, gradient(halo, SPECTRUM, turn));
			stroke(glow, paths, 6 * w, 0.9, gradient(glow, SPECTRUM, turn));
			stroke(ring, paths, 1.6 * w, 0.9, gradient(ring, SPECTRUM, turn));
			stroke(ring, paths, 1.6 * w, 1, gradient(ring, GLINTS, -t * 0.4));
		};

		// line widths and blurs are tuned for a 340px ring; on a big ring they grow
		// only so far, so the lines stay fine instead of turning into thick tubes
		const lineScale = () => Math.min(Math.max(size / 340, 0.55), 1.6);

		const resize = () => {
			width = wrap.clientWidth;
			size = wrap.clientHeight;
			dpr = Math.min(window.devicePixelRatio || 1, 2, MAX_CANVAS / Math.max(width, size, 1));
			wrap.style.setProperty('--w', String(lineScale()));
			for (const canvas of [ringCanvas, glowCanvas, haloCanvas]) {
				canvas.width = Math.round(width * dpr);
				canvas.height = Math.round(size * dpr);
			}
			if (still) draw(0);
		};
		const observer = new ResizeObserver(resize);
		observer.observe(wrap);
		resize();

		if (still) return () => observer.disconnect();

		let frame = requestAnimationFrame(function loop(now) {
			draw(now / 1000);
			frame = requestAnimationFrame(loop);
		});
		return () => {
			cancelAnimationFrame(frame);
			observer.disconnect();
		};
	});
</script>

<div class="light-ring" style:aspect-ratio={aspect} bind:this={wrap} aria-hidden="true">
	<canvas class="halo" bind:this={haloCanvas}></canvas>
	<canvas class="glow" bind:this={glowCanvas}></canvas>
	<canvas bind:this={ringCanvas}></canvas>
</div>

<style>
	.light-ring {
		position: relative;
		aspect-ratio: 1;
	}
	canvas {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
	}
	.halo {
		filter: blur(calc(12px * var(--w, 1))) saturate(1.3);
	}
	.glow {
		filter: blur(calc(2.5px * var(--w, 1)));
	}
</style>
