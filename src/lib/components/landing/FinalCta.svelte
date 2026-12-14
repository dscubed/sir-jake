<script lang="ts">
	import { landing } from '#lib/config/landing.ts';
	import type { DisplayStatus } from '#lib/domain/window.ts';
	import CtaLink from './CtaLink.svelte';
	import { reveal } from './reveal.ts';

	let { status }: { status: DisplayStatus } = $props();

	const copy = landing.cta.open;

	// Header, this section and the footer fill exactly one screen
	let footerHeight = $state(109);
	$effect(() => {
		const footer = document.querySelector('.site-footer');
		if (!footer) return;
		const observer = new ResizeObserver(
			([entry]) => (footerHeight = entry.borderBoxSize[0].blockSize)
		);
		observer.observe(footer);
		return () => observer.disconnect();
	});
</script>

<section class="final" aria-labelledby="final-title" style:--footer-height="{footerHeight}px">
	<div class="inner" use:reveal>
		<h2 id="final-title">{copy.title}</h2>
		<p>{copy.body}</p>
		<!-- Outside the application window this is the greyed-out "Applications closed" label. -->
		<CtaLink {status} class="pill-button light large" />
	</div>
</section>

<style>
	.final {
		min-height: calc(100svh - var(--nav-height) - var(--footer-height));
		display: flex;
		align-items: center;
		border-top: 1px solid var(--divider-on-dark-faint);
	}

	.inner {
		width: 100%;
		max-width: 900px;
		margin: 0 auto;
		padding: 96px var(--section-gutter);
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 24px;
		text-align: center;
	}

	h2 {
		max-width: 14ch;
		font-family: var(--font-display);
		font-size: var(--text-display);
		font-weight: 600;
		line-height: 0.98;
		letter-spacing: -0.04em;
		color: #ffffff;
		text-wrap: balance;
	}

	p {
		max-width: 46ch;
		font-size: var(--text-lg);
		color: var(--text-on-dark-2);
	}

	.inner :global(.pill-button) {
		margin-top: 8px;
	}
</style>
