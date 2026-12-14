<script lang="ts">
	import { subteamName } from '#lib/config/landing.ts';
	import type { Role } from '#lib/config/types.ts';
	import { reveal } from './landing/reveal.ts';

	let { role }: { role: Role } = $props();

	const [before, after] = $derived(role.description.split('{link}'));
</script>

<article class="role" use:reveal>
	<h3>{subteamName(role)}</h3>
	<div class="body">
		<p class="description">
			{before}{#if role.link && after !== undefined}
				<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- external link -->
				<a href={role.link.href} target="_blank" rel="noopener noreferrer">{role.link.label}</a
				>{after}{/if}
		</p>
		<details>
			<summary>What we’re looking for</summary>
			<div class="details">
				<p class="intro">{role.lookingFor.intro}</p>
				<ul>
					{#each role.lookingFor.points as point (point)}
						<li>{point}</li>
					{/each}
				</ul>
			</div>
		</details>
	</div>
</article>

<style>
	.role {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));
		gap: 12px 72px;
		padding: 32px 0;
		border-top: 1px solid var(--divider-on-dark);
	}

	h3 {
		font-family: var(--font-display);
		font-size: clamp(1.75rem, 3vw, 2.25rem);
		font-weight: 500;
		line-height: 1.1;
		letter-spacing: -0.025em;
		color: #ffffff;
	}

	.body {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	a {
		color: #ffffff;
		text-decoration: underline;
		text-underline-offset: 3px;
	}

	p,
	li {
		max-width: 60ch;
		line-height: var(--leading-relaxed);
		color: var(--text-on-dark-2);
		text-wrap: pretty;
	}

	/* Animates where ::details-content is supported, instant elsewhere */
	details {
		interpolate-size: allow-keywords;
	}

	details::details-content {
		block-size: 0;
		overflow: hidden;
		transition:
			block-size 350ms var(--ease-out),
			content-visibility 350ms allow-discrete;
	}

	details[open]::details-content {
		block-size: auto;
	}

	summary {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		padding: 4px 0;
		font-weight: 500;
		color: #ffffff;
		cursor: pointer;
		list-style: none;
	}

	summary::-webkit-details-marker {
		display: none;
	}

	/* A chevron that points down when closed and up when open. */
	summary::after {
		content: '';
		width: 7px;
		height: 7px;
		margin-top: -4px;
		border-right: 1.5px solid currentColor;
		border-bottom: 1.5px solid currentColor;
		transform: rotate(45deg);
		transition: transform 150ms ease;
	}

	details[open] summary::after {
		margin-top: 3px;
		transform: rotate(-135deg);
	}

	summary:hover {
		text-decoration: underline;
		text-underline-offset: 4px;
	}

	.details {
		display: flex;
		flex-direction: column;
		gap: 8px;
		padding-top: 8px;
	}

	.intro {
		font-weight: 600;
		color: var(--text-on-dark);
	}

	ul {
		display: flex;
		flex-direction: column;
		gap: 6px;
		margin: 0;
		padding-left: 1.25em;
	}
</style>
