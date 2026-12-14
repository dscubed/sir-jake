<script lang="ts">
	import { landing } from '#lib/config/landing.ts';
	import { reveal } from './reveal.ts';

	const { process } = landing;

	const steps = [
		{ n: '01', title: 'Application', body: process.application },
		{ n: '02', title: 'Group interview', body: process.group },
		{ n: '03', title: 'Individual interview', body: process.individual },
		{ n: '04', title: 'Offer', body: process.offer, final: true }
	];
</script>

<section id="process" aria-labelledby="process-title">
	<div class="section stack">
		<div class="intro" use:reveal>
			<h2 id="process-title" class="section-title">{process.title}</h2>
		</div>
		<ol class="steps">
			{#each steps as step, i (step.title)}
				<li use:reveal style="--reveal-delay: {i * 120}ms">
					<div class="marker" aria-hidden="true">
						<span class="dot" class:final={step.final}>{step.n}</span>
					</div>
					<h3>{step.title}</h3>
					<p class="body">{step.body}</p>
				</li>
			{/each}
		</ol>
	</div>
</section>

<style>
	.stack {
		display: flex;
		flex-direction: column;
		gap: 40px;
	}

	.intro {
		text-align: center;
	}

	.steps {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	li {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 12px;
		padding-bottom: 28px;
		text-align: center;
	}

	li > :not(.marker) {
		padding-inline: 16px;
	}

	/* Lines run from dot to dot: each step draws the half on either side of its own dot. */
	.marker {
		align-self: stretch;
		display: flex;
		align-items: center;
	}

	.marker::before,
	.marker::after {
		content: '';
		flex: 1;
		height: 1px;
		background: rgba(255, 255, 255, 0.14);
	}

	li:first-child .marker::before,
	li:last-child .marker::after {
		visibility: hidden;
	}

	@media (max-width: 799px) {
		.steps {
			grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));
			row-gap: 16px;
		}

		.marker::before,
		.marker::after {
			visibility: hidden;
		}
	}

	.dot {
		flex: none;
		width: 44px;
		height: 44px;
		display: flex;
		align-items: center;
		justify-content: center;
		border: 1px solid rgba(255, 255, 255, 0.3);
		border-radius: 50%;
		font-size: var(--text-sm);
		font-weight: 500;
		font-variant-numeric: tabular-nums;
		color: #ffffff;
	}

	.dot.final {
		background: var(--blue);
		border-color: var(--blue);
	}

	h3 {
		margin-top: 4px;
		font-size: var(--text-lg);
		font-weight: 500;
		color: var(--text-on-dark);
	}

	.body {
		max-width: 32ch;
		color: var(--muted-on-dark);
		text-wrap: pretty;
	}
</style>
