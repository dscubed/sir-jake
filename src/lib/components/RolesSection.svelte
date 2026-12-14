<script lang="ts">
	import { recruitment } from '#lib/config/recruitment.ts';
	import { countInWords, landing } from '#lib/config/landing.ts';
	import { reveal } from './landing/reveal.ts';
	import RoleCard from './RoleCard.svelte';

	const { teams } = landing;
	const title = teams.title.replace('{count}', countInWords(recruitment.roles.length));
</script>

<section id="teams" aria-labelledby="teams-title">
	<div class="section stack">
		<div class="intro" use:reveal>
			<h2 id="teams-title" class="section-title">{title}</h2>
		</div>
		<div class="list">
			{#each recruitment.roles as role (role.id)}
				<RoleCard {role} />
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
