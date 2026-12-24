import type { SdPageParams, SdPageProps, SdPageSlots } from "../SdPage.types";
import * as navigationMocks from "../../SdNavigation/mocks";

export const defaultProps: SdPageProps = {
	navigation: navigationMocks.defaults(),
};

export const defaultSlots: SdPageSlots = {
	default: "Page content",
	header: "Page header",
};

export const defaults: SdPageParams = {
	...defaultSlots,
	...defaultProps,
};
