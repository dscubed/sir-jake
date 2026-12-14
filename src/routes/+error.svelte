<script lang="ts">
	import { page } from '$app/state';
	import StatusScreen from '#lib/components/apply/StatusScreen.svelte';

	const notFound = $derived(page.status === 404);
</script>

<svelte:head>
	<title>{notFound ? 'Page not found' : 'Something went wrong'} · DSCubed Recruitment</title>
</svelte:head>

<StatusScreen
	title={notFound ? 'Page not found' : 'Something went wrong'}
	lead={notFound
		? 'That link doesn’t go anywhere. It may have moved, or the address has a typo.'
		: 'Sorry, that didn’t work on our end. Please try again in a moment.'}
	focus={false}
/>
