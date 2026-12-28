import {
	defaultParseSearch,
	defaultStringifySearch,
} from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { parseLoginSearch } from "../../src/lib/login-search";

const visit = (query: string) => parseLoginSearch(defaultParseSearch(query));

describe("login page search, through the router's own parser", () => {
	it.each([
		["emergency", "?emergency=1"],
		["signed_out", "?signed_out=1"],
	] as const)(
		"keeps %s and its URL, so the page does not redirect",
		(key, query) => {
			const search = visit(query);
			expect(search[key]).toBe(1);
			expect(defaultStringifySearch(search)).toBe(query);
		},
	);

	it("keeps an error reference made only of digits", () => {
		expect(visit("?error=sso_access_denied&ref=123456789012")).toMatchObject({
			error: "sso_access_denied",
			ref: "123456789012",
		});
	});

	it.each(["?emergency=0", "?emergency=true", "?emergency=", "?"])(
		"ignores %s",
		(query) => {
			expect(visit(query).emergency).toBeUndefined();
		},
	);
});
