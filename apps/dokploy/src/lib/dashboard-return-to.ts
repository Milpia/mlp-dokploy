const PANEL_ROOTS = new Set([
	"projects",
	"project",
	"services",
	"settings",
	"infrastructure",
	// Old links, which upstream redirects to the pages above.
	"dashboard",
]);

/**
 * Where the login page should send the user back to after signing in from a
 * panel deep link (US2). The login page sanitizes it before use.
 */
export const dashboardReturnTo = (location: {
	pathname: string;
	searchStr: string;
}): string | undefined =>
	PANEL_ROOTS.has(location.pathname.split("/")[1] ?? "")
		? `${location.pathname}${location.searchStr}`
		: undefined;
