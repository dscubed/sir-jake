<script lang="ts">
	import { onMount } from 'svelte';
	import { DRAW_DURATION, fromEuler, makeCamera, networkAt, placementFor } from './network.ts';

	let canvas: HTMLCanvasElement;
	let shown = $state(false);

	onMount(() => {
		const ctx = canvas.getContext('2d');
		const parent = canvas.parentElement;
		if (!ctx || !parent) return;

		const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

		let width = 0;
		let height = 0;
		let dpr = 1;
		let elapsed = reduce ? DRAW_DURATION : 0;
		let spin = 0;

		function cam() {
			const p = placementFor(width, height);
			return makeCamera(width, height, p.x, p.y, p.z);
		}

		function render() {
			if (!ctx || !width || !height) return;
			const camera = cam();
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
			ctx.clearRect(0, 0, width, height);

			const groupQ = fromEuler(0, spin, 0);
			const { nodes, edges } = networkAt(elapsed, groupQ, camera);
			ctx.lineWidth = 1;
			ctx.strokeStyle = '#fff';
			for (const set of edges) {
				if (!set.segments.length) continue;
				ctx.globalAlpha = set.alpha * 0.6;
				ctx.beginPath();
				for (const [x1, y1, x2, y2] of set.segments) {
					ctx.moveTo(x1, y1);
					ctx.lineTo(x2, y2);
				}
				ctx.stroke();
			}

			ctx.fillStyle = '#c4c9d2';
			for (const n of nodes) {
				ctx.globalAlpha = n.alpha;
				ctx.beginPath();
				ctx.arc(n.x, n.y, (n.word >= 0 ? 0.2 : 0.11) * n.s, 0, Math.PI * 2);
				ctx.fill();
			}

			shown = true;
		}

		function resize() {
			width = parent!.clientWidth;
			height = parent!.clientHeight;
			dpr = Math.min(2, devicePixelRatio);
			canvas.width = Math.round(width * dpr);
			canvas.height = Math.round(height * dpr);
			render();
		}

		let raf = 0;
		let last = 0;
		let onScreen = true;
		function tick(now: number) {
			// Capped so a dropped or throttled frame doesn't jump the timeline.
			const dt = Math.min(0.1, (now - last) / 1000);
			last = now;
			elapsed += dt;
			if (elapsed >= DRAW_DURATION) spin += 0.1 * dt;
			render();
			raf = requestAnimationFrame(tick);
		}
		function sync() {
			const run = !reduce && onScreen && !document.hidden;
			if (run && !raf) {
				last = performance.now();
				raf = requestAnimationFrame(tick);
			} else if (!run && raf) {
				cancelAnimationFrame(raf);
				raf = 0;
			}
		}

		const resizeObserver = new ResizeObserver(resize);
		resizeObserver.observe(parent);
		const intersectionObserver = new IntersectionObserver(([entry]) => {
			onScreen = entry.isIntersecting;
			sync();
		});
		intersectionObserver.observe(canvas);
		document.addEventListener('visibilitychange', sync);
		resize();
		sync();

		return () => {
			cancelAnimationFrame(raf);
			resizeObserver.disconnect();
			intersectionObserver.disconnect();
			document.removeEventListener('visibilitychange', sync);
		};
	});
</script>

<canvas bind:this={canvas} class:shown aria-hidden="true"></canvas>

<style>
	canvas {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		pointer-events: none;
		opacity: 0;
		transition: opacity 0.8s ease;
	}

	canvas.shown {
		opacity: 1;
	}

	@media (prefers-reduced-motion: reduce) {
		canvas {
			transition: none;
		}
	}
</style>
