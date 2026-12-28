const ENTERPRISE_SSO_SECTION = "sso";

// With a valid enterprise license upstream's SSO prevails (spec 001,
// Assumptions), so its entry stays whatever the variable says.
export const withoutEnterpriseSsoEntry = <Item extends { key: string }>(
	items: Item[],
	opts: { hide?: boolean; haveValidLicense?: boolean },
): Item[] =>
	opts.hide && !opts.haveValidLicense
		? items.filter((item) => item.key !== ENTERPRISE_SSO_SECTION)
		: items;
