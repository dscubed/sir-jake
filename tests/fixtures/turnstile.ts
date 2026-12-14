/** Cloudflare's public Turnstile test keys, safe to commit. */
export const TURNSTILE_TEST = {
	siteKeyPass: '1x00000000000000000000AA',
	siteKeyBlock: '2x00000000000000000000AB',
	secretPass: '1x0000000000000000000000000000000AA',
	secretFail: '2x0000000000000000000000000000000AA',
	dummyToken: 'XXXX.DUMMY.TOKEN.XXXX'
} as const;
