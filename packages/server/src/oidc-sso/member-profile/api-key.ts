import { db } from "@dokploy/server/db";
import { member } from "@dokploy/server/db/schema";
import type { RestrictedApiKey } from "@dokploy/server/services/api-key-access";
import { and, eq } from "drizzle-orm";

const SCOPE_COLUMNS = [
	"accessedProjects",
	"accessedEnvironments",
	"accessedServices",
] as const;

/**
 * A restricted API key carries a copy of its owner's membership, taken when the
 * request was authenticated. If the owner's profile expired since then, in this
 * request or in a parallel one, the copy still holds the old scope.
 */
export const narrowApiKeyToCurrentScope = async (key: RestrictedApiKey) => {
	const current = await db.query.member.findFirst({
		where: and(
			eq(member.userId, key.member.userId),
			eq(member.organizationId, key.member.organizationId),
		),
		columns: {
			accessedProjects: true,
			accessedEnvironments: true,
			accessedServices: true,
		},
	});
	for (const column of SCOPE_COLUMNS) {
		const allowed = new Set(current?.[column]);
		key.member[column] = key.member[column].filter((id) => allowed.has(id));
	}
};
