export type LoginSearch = {
	error?: string;
	ref?: string;
	returnTo?: string;
	emergency?: 1;
	signed_out?: 1;
	mcp?: string;
};

// The router parses search values as JSON, so `emergency=1` arrives as a number.
const optionalString = (value: unknown) =>
	typeof value === "string" || typeof value === "number"
		? String(value)
		: undefined;

const optionalFlag = (value: unknown) =>
	value === 1 || value === "1" ? 1 : undefined;

export const parseLoginSearch = (
	search: Record<string, unknown>,
): LoginSearch => ({
	error: optionalString(search.error),
	ref: optionalString(search.ref),
	returnTo: optionalString(search.returnTo),
	emergency: optionalFlag(search.emergency),
	signed_out: optionalFlag(search.signed_out),
	mcp: optionalString(search.mcp),
});
