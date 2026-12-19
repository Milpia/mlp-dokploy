/**
 * Where the login page should send the user back to after signing in from a
 * dashboard deep link (US2). The login page sanitizes it before use.
 */
export const dashboardReturnTo = (location: {
	pathname: string;
	searchStr: string;
}): string | undefined =>
	location.pathname === "/dashboard" ||
	location.pathname.startsWith("/dashboard/")
		? `${location.pathname}${location.searchStr}`
		: undefined;
