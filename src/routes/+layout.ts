import { dev } from '$app/env';
import { inject } from '@vercel/analytics';
import { recruitment } from '#lib/config/recruitment.ts';
import { applicationWindow, displayStatus, windowState } from '#lib/domain/window.ts';
import type { LayoutLoad } from './$types';

// The /sveltekit helper uses $app/stores, which SvelteKit 3 removed, so use the plain script
inject({ mode: dev ? 'development' : 'production', framework: 'sveltekit' });

const applyWindow = applicationWindow(recruitment);

/** Window status at render time, which is build time for the prerendered landing page. */
export const load: LayoutLoad = () => ({
	windowStatus: displayStatus(windowState(new Date(), applyWindow))
});
