import {
	DRAFT_DEBOUNCE_MS,
	DRAFT_KEY,
	isBlank,
	parseDraft,
	parseDraftSubmissionId
} from './draft.ts';
import type { FormValues } from './fields.ts';

/** The applicant's own clock and time zone: it's their draft, on their device. */
const timeFormat = new Intl.DateTimeFormat('en-AU', { hour: 'numeric', minute: '2-digit' });

/** Autosaves answers to localStorage. Storage errors never block applying, and the resume isn't saved. */
export class DraftStore {
	/** When the draft was last written (ms since epoch), for "Draft saved at 3:41 pm". */
	savedAt = $state<number | null>(null);

	/** Sent on every attempt so the server recognises a retry. Empty until load(), so SSR and hydration agree. */
	submissionId = $state('');

	#timer: ReturnType<typeof setTimeout> | undefined;

	/** Reads the saved draft (browser only) and settles this draft's submission ID. */
	load(): Partial<FormValues> | null {
		let raw: string | null = null;
		try {
			raw = localStorage.getItem(DRAFT_KEY);
		} catch {
			// Storage unavailable: start a fresh draft.
		}
		this.submissionId = parseDraftSubmissionId(raw) ?? crypto.randomUUID();
		return parseDraft(raw);
	}

	/** Debounced: only the last call within 500 ms is written. */
	schedule(values: FormValues) {
		clearTimeout(this.#timer);
		const snapshot = JSON.stringify({ ...values, submissionId: this.submissionId });
		const blank = isBlank(values);
		this.#timer = setTimeout(() => {
			try {
				if (blank) {
					localStorage.removeItem(DRAFT_KEY);
					this.savedAt = null;
				} else {
					localStorage.setItem(DRAFT_KEY, snapshot);
					this.savedAt = Date.now();
				}
			} catch {
				// Storage unavailable: the form still works, it just won't survive a refresh.
			}
		}, DRAFT_DEBOUNCE_MS);
	}

	/** Removes the draft and starts a new submission ID. Called after success and by "Clear form". */
	clear() {
		clearTimeout(this.#timer);
		this.savedAt = null;
		this.submissionId = crypto.randomUUID();
		try {
			localStorage.removeItem(DRAFT_KEY);
		} catch {
			// Nothing to clear.
		}
	}

	/** Stops a pending save, e.g. when the page is left. */
	cancel() {
		clearTimeout(this.#timer);
	}

	get note(): string {
		if (this.savedAt === null) return 'Drafts save automatically';
		return `Draft saved at ${timeFormat.format(this.savedAt)}`;
	}
}
