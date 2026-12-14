declare global {
	namespace App {}

	/** The parts of Cloudflare Turnstile's browser API the form uses. */
	interface TurnstileApi {
		render(
			el: HTMLElement,
			options: { sitekey: string; theme?: 'light' | 'dark' | 'auto'; size?: 'normal' | 'flexible' }
		): string;
		reset(widgetId: string): void;
		remove(widgetId: string): void;
	}

	interface Window {
		turnstile?: TurnstileApi;
	}
}

export {};
