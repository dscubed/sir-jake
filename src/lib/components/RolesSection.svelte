<script lang="ts">
	import { recruitment } from '#lib/config/recruitment.ts';
	import { countInWords, landing, teamsOf } from '#lib/config/landing.ts';
	import { reveal } from './landing/reveal.ts';
	import RoleCard from './RoleCard.svelte';

	const { teams } = landing;
	const groups = teamsOf(recruitment.roles);
	const title = teams.title.replace('{count}', countInWords(groups.length));
</script>

<section id="teams" aria-labelledby="teams-title">
	<div class="section stack">
		<div class="intro" use:reveal>
			<h2 id="teams-title" class="section-title">{title}</h2>
		</div>
		<div class="list">
			{#each groups as team (team.name)}
				<RoleCard {...team} />
			{/each}
		</div>
	</div>
</section>

<style>
	.stack {
		display: flex;
		flex-direction: column;
		gap: 48px;
	}

	.intro {
		display: flex;
		flex-direction: column;
		gap: 12px;
		max-width: 65ch;
	}

	.list {
		border-bottom: 1px solid var(--divider-on-dark);
	}
</style>
