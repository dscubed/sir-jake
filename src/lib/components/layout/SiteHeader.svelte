<script lang="ts">
	import logoWhite from '#lib/assets/brand/full-logo-white.png';
	import discordIcon from '#lib/assets/brand/discord.png';
	import { site } from '#lib/config/site.ts';
	import type { NavCta, NavLink } from './nav.ts';

	interface Props {
		/** Where the logo links to. */
		homeHref: string;
		/** Text links, hidden on narrow screens where they would not fit. */
		links: NavLink[];
		/** The pill button on the right. */
		cta: NavCta;
		/** Transparent, so the page's background shows through on dark pages. */
		overlay?: boolean;
	}

	let { homeHref, links, cta, overlay = false }: Props = $props();

	// Scrolling down hides everything but the logo and the pill, scrolling up shows it again
	let collapsed = $state(false);
	$effect(() => {
		let last = scrollY;
		const onScroll = () => {
			const y = scrollY;
			if (Math.abs(y - last) < 8) return;
			collapsed = y > last && y > 80;
			last = y;
		};
		addEventListener('scroll', onScroll, { passive: true });
		return () => removeEventListener('scroll', onScroll);
	});
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -- internal hrefs are resolved in +layout.svelte -->
<header class="site-header" class:overlay>
	<div class="bar">
		<a class="brand" href={homeHref}>
			<img src={logoWhite} alt="{site.name} home" width="126" height="36" />
		</a>
		<nav aria-label="Main">
			<div class="extra" class:collapsed>
				<a
					class="icon-link"
					href={site.discordUrl}
					target="_blank"
					rel="noopener noreferrer"
					aria-label="{site.name} Discord (opens in a new tab)"
				>
					<img src={discordIcon} alt="" width="20" height="16" />
				</a>
				<span class="divider" aria-hidden="true"></span>
				<ul class="links">
					{#each links as link (link.href)}
						<li><a href={link.href}>{link.label}</a></li>
					{/each}
				</ul>
			</div>
			{#if cta.href}
				<a
					class="pill"
					href={cta.href}
					target={cta.external ? '_blank' : undefined}
					rel={cta.external ? 'noopener noreferrer' : undefined}
					aria-current={cta.current ? 'page' : undefined}
				>
					{cta.label}
					{#if cta.external}<span class="visually-hidden">(opens in a new tab)</span>{/if}
				</a>
			{:else}
				<span class="pill closed">{cta.label}</span>
			{/if}
		</nav>
	</div>
</header>

<style>
	.site-header {
		position: sticky;
		top: 0;
		z-index: 20;
		background: var(--bg-dark);
		border-bottom: 1px solid var(--divider-on-dark-faint);
	}

	.site-header.overlay {
		background: transparent;
		border-bottom-color: transparent;
	}

	.extra {
		display: flex;
		align-items: center;
		gap: 22px;
		transition:
			opacity var(--duration-base) var(--ease-out),
			transform var(--duration-base) var(--ease-out);
	}

	/* visibility waits for the fade, then takes the hidden links out of the tab order. */
	.extra.collapsed {
		opacity: 0;
		transform: translateY(-6px);
		visibility: hidden;
		pointer-events: none;
		transition:
			opacity var(--duration-base) var(--ease-out),
			transform var(--duration-base) var(--ease-out),
			visibility 0s var(--duration-base);
	}

	.bar {
		max-width: var(--nav-width);
		height: var(--nav-height);
		margin: 0 auto;
		padding: 0 var(--nav-gutter);
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 20px;
	}

	.brand {
		display: flex;
		align-items: center;
		min-height: 44px;
	}

	.brand img {
		height: 36px;
		width: auto;
	}

	nav {
		display: flex;
		align-items: center;
		gap: 22px;
	}

	.links {
		display: flex;
		align-items: center;
		gap: 22px;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	/* Text links keep the 14px look but get a 44px tall tap target. */
	.links a,
	.icon-link {
		display: flex;
		align-items: center;
		min-height: 44px;
		color: var(--text-on-dark);
		font-size: var(--text-sm);
		transition: color var(--duration-fast) var(--ease-out);
	}

	.icon-link {
		min-width: 44px;
		justify-content: center;
		margin-inline: -12px;
	}

	.icon-link img {
		height: 16px;
		width: auto;
	}

	.links a:hover,
	.icon-link:hover {
		color: #ffffff;
	}

	.divider {
		width: 1px;
		height: 18px;
		background: rgba(255, 255, 255, 0.18);
	}

	.pill {
		position: relative;
		height: 35px;
		display: flex;
		align-items: center;
		padding: 0 16px;
		border-radius: var(--radius-pill);
		background: var(--text-on-dark);
		color: var(--bg-dark);
		font-size: var(--text-sm);
		white-space: nowrap;
		transition: background-color var(--duration-fast) var(--ease-out);
	}

	/* Extends the 35px pill's tap target to 44px without changing how it looks. */
	.pill::after {
		content: '';
		position: absolute;
		inset: -5px 0;
	}

	a.pill:hover {
		background: #ffffff;
		color: var(--bg-dark);
	}

	.pill.closed {
		background: rgba(255, 255, 255, 0.12);
		color: var(--text-on-dark-2);
		cursor: default;
		user-select: none;
	}

	@media (max-width: 719px) {
		.links,
		.divider {
			display: none;
		}
	}
</style>
