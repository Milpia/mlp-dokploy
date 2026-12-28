import { describe, expect, it } from "vitest";
import { dashboardReturnTo } from "@/lib/dashboard-return-to";

describe("dashboardReturnTo (US2 deep links)", () => {
	it("keeps the dashboard path and query for the login page", () => {
		expect(
			dashboardReturnTo({
				pathname: "/dashboard/project/abc",
				searchStr: "?tab=logs",
			}),
		).toBe("/dashboard/project/abc?tab=logs");
	});

	it("covers the pages of the panel", () => {
		for (const pathname of [
			"/projects",
			"/project/abc",
			"/services",
			"/settings/users",
			"/infrastructure/local/docker",
		]) {
			expect(dashboardReturnTo({ pathname, searchStr: "" })).toBe(pathname);
		}
	});

	it("covers /dashboard itself", () => {
		expect(dashboardReturnTo({ pathname: "/dashboard", searchStr: "" })).toBe(
			"/dashboard",
		);
	});

	it("does not touch other routes", () => {
		for (const pathname of [
			"/",
			"/register",
			"/api/auth/get-session",
			"/dashboards",
		]) {
			expect(dashboardReturnTo({ pathname, searchStr: "" })).toBeUndefined();
		}
	});
});
