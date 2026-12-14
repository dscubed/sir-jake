<script lang="ts">
	import { landing } from '#lib/config/landing.ts';
	import type { DisplayStatus } from '#lib/domain/window.ts';
	import CtaLink from './CtaLink.svelte';
	import NetworkVisualiser from './NetworkVisualiser.svelte';

	let { status }: { status: DisplayStatus } = $props();

	const { title, highlight, lead } = landing.hero;
	const [before, after] = title.split(highlight);
</script>

<section class="hero" aria-labelledby="hero-title">
	<NetworkVisualiser />
	<div class="inner">
		<h1 id="hero-title">{before}<span class="accent">{highlight}</span>{after}</h1>
		<p class="lead">{lead}</p>
		<div class="actions">
			<CtaLink {status} class="pill-button light large" />
			<a class="pill-button outline large" href="#teams">Explore teams</a>
		</div>
	</div>
</section>

<style>
	.hero {
		position: relative;
		overflow: hidden;
		min-height: calc(100svh - var(--nav-height));
		display: flex;
		align-items: center;
	}

	/* Dims the network behind the text so the headline stays readable. */
	.hero::after {
		content: '';
		position: absolute;
		inset: 0;
		pointer-events: none;
		background: radial-gradient(ellipse 50% 40% at 50% 50%, rgb(20 20 30 / 0.7), transparent);
	}

	.inner {
		position: relative;
		z-index: 1;
		width: 100%;
		max-width: var(--section-width);
		margin: 0 auto;
		padding: 64px var(--section-gutter) 96px;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 28px;
		text-align: center;
	}

	.inner > * {
		animation: rise 1.2s cubic-bezier(0.16, 1, 0.3, 1) both;
	}

	.lead {
		animation-delay: 150ms;
	}

	.actions {
		animation-delay: 300ms;
	}

	@keyframes rise {
		from {
			opacity: 0;
			transform: translateY(24px);
		}
	}

	h1 {
		max-width: 13ch;
		font-family: var(--font-display);
		font-size: var(--text-display);
		font-weight: 600;
		line-height: 0.98;
		letter-spacing: -0.04em;
		color: #ffffff;
		text-wrap: balance;
	}

	.accent {
		color: var(--blue-text-dark);
	}

	.lead {
		max-width: 46ch;
		font-size: var(--text-lg);
		line-height: var(--leading-normal);
		color: var(--text-on-dark-2);
		text-wrap: pretty;
	}

	.actions {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 12px;
		margin-top: 8px;
	}
</style>
