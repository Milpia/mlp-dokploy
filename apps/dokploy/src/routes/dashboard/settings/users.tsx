import { createFileRoute, redirect } from "@tanstack/react-router";
import { SignInWithSso } from "~/components/auth/sign-in-with-sso";
import { userManagementVisibility } from "~/components/dashboard/settings/oidc-sso/user-management-visibility";
import { ShowProjectAssignments } from "~/components/dashboard/settings/users/project-assignments/show-project-assignments";
import { SecuritySettings } from "~/components/dashboard/settings/users/security-settings";
import { ShowInvitations } from "~/components/dashboard/settings/users/show-invitations";
import { ShowUsers } from "~/components/dashboard/settings/users/show-users";
import { ManageCustomRoles } from "~/components/proprietary/roles/manage-custom-roles";
import { AlertBlock } from "~/components/shared/alert-block";
import { pageTitle } from "~/lib/head";
import { api } from "~/utils/api";

export const Route = createFileRoute("/dashboard/settings/users")({
	beforeLoad: async ({ context }) => {
		const permissions = await context.trpc.user.getPermissions
			.fetch()
			.catch(() => null);
		if (permissions && !permissions.member.read) {
			throw redirect({ to: "/" });
		}
	},
	loader: async ({ context }) => {
		await Promise.all([
			context.trpc.user.get.prefetch(),
			context.trpc.settings.isCloud.prefetch(),
		]);
	},
	head: ({ matches }) => pageTitle(matches, "Users"),
	component: Page,
});

function Page() {
	const { data: auth } = api.user.get.useQuery();
	const { data: permissions } = api.user.getPermissions.useQuery();
	const isOwner = auth?.role === "owner";
	const isOwnerOrAdmin = isOwner || auth?.role === "admin";
	const { data: userManagement } = api.oidcSso.userManagementStatus.useQuery();
	const { canInvite, canManageRoles, showExpiredNotice } =
		userManagementVisibility(
			{
				canInvite: permissions?.member.create ?? false,
				canManageRoles: isOwnerOrAdmin,
			},
			userManagement,
		);

	return (
		<div className="flex flex-col gap-4 w-full">
			{showExpiredNotice && (
				<div className="w-full max-w-5xl mx-auto">
					<AlertBlock type="warning">
						<div className="flex flex-col gap-3">
							<span>
								Your permission to manage users expired. Sign in with SSO again.
							</span>
							<div className="max-w-xs">
								<SignInWithSso
									label="Sign in with SSO"
									returnTo="/dashboard/settings/users"
								/>
							</div>
						</div>
					</AlertBlock>
				</div>
			)}
			<ShowUsers />
			{canInvite && <ShowInvitations />}
			{canManageRoles && <ShowProjectAssignments />}
			{canManageRoles && <ManageCustomRoles />}
			{isOwner && <SecuritySettings />}
		</div>
	);
}
