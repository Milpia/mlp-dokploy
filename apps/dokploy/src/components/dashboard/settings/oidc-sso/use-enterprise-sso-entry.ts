import { api } from "@/utils/api";
import { withoutEnterpriseSsoEntry } from "./enterprise-sso-entry";

/** Applies FR-026 to a list of settings sections (sidebar, search and page). */
export const useEnterpriseSsoEntry = (enabled = true) => {
	const { data: oidcSso } = api.oidcSso.publicConfig.useQuery(undefined, {
		enabled,
	});
	const { data: haveValidLicense } =
		api.licenseKey.haveValidLicenseKey.useQuery(undefined, { enabled });
	return <Item extends { key: string }>(items: Item[]) =>
		withoutEnterpriseSsoEntry(items, {
			hide: oidcSso?.hideEnterpriseSso,
			haveValidLicense,
		});
};
