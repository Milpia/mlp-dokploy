import { API_KEY_READ_ONLY_ROLE } from "@dokploy/server/lib/access-control";

/**
 * Upstream gives read-only API keys a role of their own, which hides that the
 * owner is a member. The guards look the profile up by user id, so treating the
 * key as a member keeps its expiry and masking and changes nothing for a key
 * of an owner or admin, who have no profile.
 */
export const guardedUser = <User extends { role?: string | null }>(
	user: User | null | undefined,
): User | null | undefined =>
	user?.role === API_KEY_READ_ONLY_ROLE ? { ...user, role: "member" } : user;
