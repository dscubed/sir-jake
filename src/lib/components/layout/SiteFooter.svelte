<script lang="ts">
	import discordIcon from '#lib/assets/brand/discord.png';
	import { site } from '#lib/config/site.ts';

	interface Props {
		/** `dark` on the landing page, `navy` under the white application page. */
		variant?: 'dark' | 'navy';
		/** Built with resolve() in +layout.svelte. */
		privacyHref: string;
	}

	let { variant = 'dark', privacyHref }: Props = $props();
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -- privacyHref is resolved by the layout, Discord is external -->
<footer class="site-footer {variant}">
	<div class="bar">
		<p class="copyright">© 2027 {site.name} · Data Science Student Society</p>
		<a class="link" href={privacyHref}>Privacy</a>
		<a class="discord" href={site.discordUrl} target="_blank" rel="noopener noreferrer">
			<img src={discordIcon} alt="" width="17" height="13" />
			Join our Discord
			<span class="visually-hidden">(opens in a new tab)</span>
		</a>
	</div>
</footer>

<style>
	.site-footer {
		--footer-text: var(--muted-on-dark);
		border-top: 1px solid var(--divider-on-dark-faint);
	}

	.site-footer.navy {
		--footer-text: var(--text-on-dark-2);
		background: var(--navy);
		border-top: 0;
	}

	.bar {
		max-width: var(--nav-width);
		margin: 0 auto;
		padding: 32px var(--nav-gutter);
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 8px 24px;
	}

	.copyright {
		margin-right: auto;
		font-size: var(--text-xs);
		color: var(--footer-text);
	}

	.link {
		display: flex;
		align-items: center;
		min-height: 44px;
		font-size: var(--text-xs);
		color: var(--footer-text);
		transition: color var(--duration-fast) var(--ease-out);
	}

	.link:hover {
		color: #ffffff;
	}

	.discord {
		display: flex;
		align-items: center;
		gap: 8px;
		min-height: 44px;
		font-size: var(--text-xs);
		color: var(--footer-text);
		transition: color var(--duration-fast) var(--ease-out);
	}

	.discord img {
		height: 13px;
		width: auto;
	}

	.discord:hover {
		color: #ffffff;
	}
</style>
