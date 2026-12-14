<script lang="ts">
	import { collectionNotice } from '#lib/config/notice.ts';
	import { site } from '#lib/config/site.ts';
</script>

<svelte:head>
	<title>Privacy · {site.name} Recruitment</title>
	<meta name="description" content={collectionNotice.paragraphs[0]} />
</svelte:head>

<article class="content privacy" aria-labelledby="privacy-title">
	<h1 id="privacy-title">Privacy</h1>
	<h2>{collectionNotice.title}</h2>
	{#each collectionNotice.paragraphs as paragraph (paragraph)}
		<p>{paragraph}</p>
	{/each}
</article>

<style>
	.privacy {
		padding-block: clamp(64px, 10vw, 128px);
		display: flex;
		flex-direction: column;
		gap: 20px;
	}

	h1 {
		margin-bottom: 16px;
		font-family: var(--font-display);
		font-size: clamp(2.5rem, 6vw, 4.5rem);
		font-weight: 600;
		line-height: 1;
		letter-spacing: -0.04em;
		color: #ffffff;
	}

	h2 {
		font-size: var(--text-xl);
		font-weight: 500;
		color: var(--text-on-dark);
	}

	p {
		font-size: var(--text-lg);
		line-height: var(--leading-relaxed);
		color: var(--text-on-dark-2);
		text-wrap: pretty;
	}
</style>
