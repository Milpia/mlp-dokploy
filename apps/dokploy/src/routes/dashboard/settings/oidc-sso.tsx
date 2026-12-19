import { createFileRoute, redirect } from "@tanstack/react-router";
import { OidcSsoSettings } from "~/components/dashboard/settings/oidc-sso/oidc-sso-settings";
import { pageTitle } from "~/lib/head";

export const Route = createFileRoute("/dashboard/settings/oidc-sso")({
	// Only hides the page: every oidcSso procedure checks the instance owner again.
	beforeLoad: async ({ context }) => {
		const isCloud = await context.trpc.settings.isCloud.fetch();
		const user = await context.trpc.user.get.fetch().catch(() => null);
		if (isCloud || !user?.isInstanceOwner) {
			throw redirect({ to: "/" });
		}
	},
	loader: async ({ context }) => {
		await context.trpc.oidcSso.get.prefetch();
	},
	head: ({ matches }) => pageTitle(matches, "Single sign-on"),
	component: Page,
});

function Page() {
	return (
		<div className="flex flex-col gap-4 w-full">
			<OidcSsoSettings />
		</div>
	);
}
