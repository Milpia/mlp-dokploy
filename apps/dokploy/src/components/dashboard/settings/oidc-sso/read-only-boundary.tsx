import type { ReactNode } from "react";
import { AlertBlock } from "@/components/shared/alert-block";
import { api } from "@/utils/api";
import { isReadableSection, isReadOnlyService } from "./member-profile-view";

export const useReadOnlyService = (serviceId: string): boolean => {
	const { data } = api.oidcSso.memberProfileStatus.useQuery(undefined, {
		retry: false,
	});
	return isReadOnlyService(data, serviceId);
};

export const ReadOnlyNotice = () => (
	<AlertBlock type="info">
		Read-only: you can view this service, its logs and deployments, but not
		change it.
	</AlertBlock>
);

/**
 * Renders the sections of a read-only service that change things (spec 006,
 * FR-010, research R10) inside a disabled fieldset, which disables every
 * native button, input and menu trigger in them; the server refuses the
 * changes anyway.
 */
export const readOnlySections = <
	Section extends { id: string; content: ReactNode },
>(
	sections: Section[],
): Section[] =>
	sections.map((section) =>
		isReadableSection(section.id)
			? section
			: {
					...section,
					content: (
						<fieldset
							disabled
							className="m-0 flex min-w-0 flex-col gap-3 border-0 p-0"
						>
							{section.content}
						</fieldset>
					),
				},
	);
