// The SDK is CommonJS and Vite dev can't take named imports from it, so re-export from one place
import notion from '@notionhq/client';

export const { Client, APIErrorCode, RequestTimeoutError, isFullPage, isHTTPResponseError } =
	notion;
export type Client = InstanceType<typeof Client>;
