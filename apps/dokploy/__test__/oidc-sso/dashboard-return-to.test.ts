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
