import type { SdNavigationProps } from "../SdNavigation.types";

export const defaults = (
	action: () => unknown = () => {},
): SdNavigationProps => ({
	nodes: [
		{
			label: "entry 1",
			href: "#",
		},
		{
			label: "entry 2",
			active: true,
			action,
		},
	],
});
