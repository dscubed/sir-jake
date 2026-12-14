import type { ApplyActionData, SubmitResult } from '#lib/domain/application.ts';

const STATUS = {
	closed: 403,
	captcha: 400,
	invalid: 400,
	duplicate: 409,
	upstream: 502
} as const;

/** Status and data for each outcome. Never echoes the page ID or the file. */
export function toActionResponse(result: SubmitResult): { status: number; data: ApplyActionData } {
	if (result.ok) {
		return { status: 200, data: { ok: true, submittedAt: result.submittedAt.toISOString() } };
	}
	if (result.reason === 'invalid') {
		return {
			status: STATUS.invalid,
			data: { ok: false, reason: 'invalid', fieldErrors: result.fieldErrors }
		};
	}
	return { status: STATUS[result.reason], data: { ok: false, reason: result.reason } };
}
