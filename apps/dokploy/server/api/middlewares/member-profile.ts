import { getOidcSsoServices } from "@dokploy/server/oidc-sso";
import { narrowApiKeyToCurrentScope } from "@dokploy/server/oidc-sso/member-profile/api-key";
import {
	checkMemberProfileExpiry,
	defaultMemberProfileExpiryDeps,
	MEMBER_PROFILE_EXPIRED_MESSAGE,
	type MemberProfileExpiryDeps,
} from "@dokploy/server/oidc-sso/member-profile/expiry";
import type { RestrictedApiKey } from "@dokploy/server/services/api-key-access";
import { TRPCError } from "@trpc/server";
import { guardedUser } from "./guarded-user";

interface GuardOptions<TResult> {
	ctx: {
		user?: { id: string; role?: string | null } | null;
		session?: { restrictedApiKey?: RestrictedApiKey } | null;
	};
	next: () => Promise<TResult>;
}

/**
 * Chained in protectedProcedure after the user-management guard (spec 005,
 * research R6). It only acts on members with a group profile; everyone else
 * goes straight to next().
 */
export const createMemberProfileGuard =
	(
		resolveDeps: () => MemberProfileExpiryDeps = () =>
			defaultMemberProfileExpiryDeps(getOidcSsoServices()),
	) =>
	async <TResult>({ ctx, next }: GuardOptions<TResult>): Promise<TResult> => {
		const user = guardedUser(ctx.user);
		if (user?.role !== "member") return next();
		const result = await checkMemberProfileExpiry(
			{ id: user.id, role: user.role },
			resolveDeps(),
		);
		if (!result.ok) {
			throw new TRPCError({
				code: "FORBIDDEN",
				message: MEMBER_PROFILE_EXPIRED_MESSAGE,
			});
		}
		const apiKey = ctx.session?.restrictedApiKey;
		if (apiKey && result.outcome !== "valid") {
			await narrowApiKeyToCurrentScope(apiKey);
		}
		return next();
	};

export const memberProfileGuard = createMemberProfileGuard();
