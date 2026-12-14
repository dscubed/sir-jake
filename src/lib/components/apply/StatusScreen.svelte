<script lang="ts">
	import type { Snippet } from 'svelte';
	import { resolve } from '$app/paths';

	/** Full-page result screen: after a submission, instead of the form when applications are closed, and for errors. */
	interface Props {
		title: string;
		lead: string;
		/** Move focus to the heading. Only after a submission, never on a plain page load. */
		focus?: boolean;
		/** Extra content between the lead and the button. */
		children?: Snippet;
		centered?: boolean;
	}

	let { title, lead, focus = true, children, centered = false }: Props = $props();

	let heading: HTMLHeadingElement | undefined = $state();

	// Focus the heading so screen readers announce the result, without scrolling again
	$effect(() => {
		if (focus) heading?.focus({ preventScroll: true });
	});
</script>

<section class="status-screen" aria-labelledby="status-title">
	<div class="inner" class:centered>
		<h1 id="status-title" bind:this={heading} tabindex="-1">{title}</h1>
		<p class="lead">{lead}</p>
		{@render children?.()}
		<a class="pill-button light large" href={resolve('/')}>Back to recruitment</a>
	</div>
</section>

<style>
	/* Result screens use the dark background, not the white /apply one */
	:global(main.light):has(.status-screen) {
		background: transparent;
	}

	:global(body):has(.status-screen) :global(.site-footer.navy) {
		background: transparent;
		border-top: 1px solid var(--divider-on-dark-faint);
	}

	.status-screen {
		min-height: calc(80svh - var(--nav-height));
		display: flex;
		align-items: center;
	}

	.inner {
		width: 100%;
		max-width: var(--section-width);
		margin: 0 auto;
		padding: 96px var(--section-gutter);
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 24px;
	}

	.inner.centered {
		align-items: center;
		text-align: center;
	}

	.inner > :global(*) {
		animation: rise 1.2s cubic-bezier(0.16, 1, 0.3, 1) both;
	}

	.inner > :global(:nth-child(2)) {
		animation-delay: 150ms;
	}

	.inner > :global(:nth-child(n + 3)) {
		animation-delay: 300ms;
	}

	@keyframes rise {
		from {
			opacity: 0;
			transform: translateY(24px);
		}
	}

	h1 {
		max-width: 16ch;
		font-family: var(--font-display);
		font-size: clamp(2.5rem, 6vw, 4.5rem);
		font-weight: 600;
		line-height: 1;
		letter-spacing: -0.04em;
		color: #ffffff;
		text-wrap: balance;
	}

	h1:focus {
		outline: none;
	}

	.lead {
		max-width: 46ch;
		font-size: var(--text-lg);
		line-height: var(--leading-normal);
		color: var(--text-on-dark-2);
		text-wrap: pretty;
	}

	.pill-button {
		margin-top: 8px;
	}
</style>
