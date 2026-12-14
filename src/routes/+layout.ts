import { dev } from '$app/env';
import { injectAnalytics } from '@vercel/analytics/sveltekit';
import { recruitment } from '#lib/config/recruitment.ts';
import { applicationWindow, displayStatus, windowState } from '#lib/domain/window.ts';
import type { LayoutLoad } from './$types';

injectAnalytics({ mode: dev ? 'development' : 'production' });

const applyWindow = applicationWindow(recruitment);

/** Window status at render time, which is build time for the prerendered landing page. */
export const load: LayoutLoad = () => ({
	windowStatus: displayStatus(windowState(new Date(), applyWindow))
});
