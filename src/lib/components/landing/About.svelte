<script lang="ts">
	import { landing } from '#lib/config/landing.ts';

	import { reveal } from './reveal.ts';

	const { about } = landing;
</script>

<section id="about" aria-labelledby="about-title">
	<div class="section grid" use:reveal>
		<h2 id="about-title" class="words">
			{#each about.words as word, i (word)}
				<span class:accent={i === 1}>{word}</span>
			{/each}
		</h2>
		<div class="text">
			<p class="lead">{about.lead}</p>
			<p class="body">{about.body}</p>
		</div>
	</div>
</section>

<style>
	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));
		gap: 32px 72px;
		align-items: end;
	}

	.words {
		display: flex;
		flex-direction: column;
		font-family: var(--font-display);
		font-size: var(--text-h2);
		font-weight: 500;
		line-height: 1.05;
		letter-spacing: -0.03em;
		color: #ffffff;
	}

	.words .accent {
		color: var(--blue-text-dark);
	}

	.text {
		display: flex;
		flex-direction: column;
		gap: 16px;
	}

	.lead {
		font-size: var(--text-lg);
		line-height: var(--leading-relaxed);
		color: var(--text-on-dark);
		text-wrap: pretty;
	}

	.body {
		line-height: var(--leading-relaxed);
		color: var(--muted-on-dark);
		text-wrap: pretty;
	}
</style>
