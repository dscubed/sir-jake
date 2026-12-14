import { isSubmissionId } from '#lib/domain/submissionId.ts';
import { emptyValues, type FormValues } from './fields.ts';

/** localStorage key for the in-progress application, one per cycle. */
export const DRAFT_KEY = 'dscubed-2027s1-draft';

/** How long typing must pause before the draft is written. */
export const DRAFT_DEBOUNCE_MS = 500;

/** Keeps only known fields of the right type, so an old or tampered draft can't break the form. */
export function parseDraft(raw: string | null): Partial<FormValues> | null {
	if (!raw) return null;
	let data: unknown;
	try {
		data = JSON.parse(raw);
	} catch {
		return null;
	}
	if (typeof data !== 'object' || data === null || Array.isArray(data)) return null;

	const empty = emptyValues();
	const draft: Partial<FormValues> = {};
	for (const key of Object.keys(empty) as (keyof FormValues)[]) {
		const value = (data as Record<string, unknown>)[key];
		const ok = Array.isArray(empty[key])
			? Array.isArray(value) && value.every((v) => typeof v === 'string')
			: typeof value === 'string';
		if (ok) (draft as Record<string, unknown>)[key] = value;
	}
	return Object.keys(draft).length ? draft : null;
}

/** The draft's submission ID, if valid. */
export function parseDraftSubmissionId(raw: string | null): string | null {
	if (!raw) return null;
	try {
		const id = (JSON.parse(raw) as Record<string, unknown> | null)?.submissionId;
		return isSubmissionId(id) ? id : null;
	} catch {
		return null;
	}
}

/** True when nothing has been typed or picked, so there is nothing worth saving. */
export function isBlank(values: FormValues): boolean {
	return Object.values(values).every((v) => (Array.isArray(v) ? v.length === 0 : v.trim() === ''));
}
