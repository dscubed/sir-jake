import type { Application, ResumeFile } from '#lib/domain/application.ts';

/** ID of a Notion file upload whose status is `uploaded`, ready to attach to a page. */
export type FileUploadId = string;

/** ID of a created Notion page. */
export type PageId = string;

/** An application that is already stored. */
export interface ExistingApplication {
	pageId: PageId;
	/** Missing only if someone cleared it by hand in Notion. */
	submissionId: string | undefined;
	submittedAt: Date | undefined;
}

/** Notion still failed after retries. Nothing was created, so the applicant can retry. */
export class UpstreamError extends Error {
	/** Which repository call failed. Safe to log, never holds applicant data. */
	readonly operation: 'findByEmail' | 'uploadResume' | 'create';

	constructor(operation: UpstreamError['operation'], options?: { cause?: unknown }) {
		super(`Notion ${operation} failed after retries`, options);
		this.name = 'UpstreamError';
		this.operation = operation;
	}
}

/** Where applications are stored. Implemented by the Notion repository and an in-memory fake. */
export interface ApplicantRepository {
	/** The application stored for this normalised email, if any. Throws UpstreamError. */
	findByEmail(email: string): Promise<ExistingApplication | undefined>;

	/** Uploads the resume and returns its ID once uploaded. Throws UpstreamError. */
	uploadResume(file: ResumeFile): Promise<FileUploadId>;

	/** Creates the applicant's page and returns its ID, never a duplicate on retry. Throws UpstreamError. */
	create(app: Application, resume: FileUploadId): Promise<PageId>;
}

/** Bot check for a submission. */
export interface CaptchaVerifier {
	/** True only if the provider confirms the token. Never throws. */
	verify(token: string, ip: string): Promise<boolean>;
}

/** Source of the current time, so tests can simulate the application window opening and closing. */
export interface Clock {
	now(): Date;
}

export const systemClock: Clock = { now: () => new Date() };
