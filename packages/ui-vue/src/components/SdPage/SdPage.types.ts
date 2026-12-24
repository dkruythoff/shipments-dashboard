import type { VNode } from "vue";
import type { SdNavigationProps } from "../SdNavigation";

export interface SdPageSlots {
	default?: (() => VNode[]) | string;
	header?: (() => VNode[]) | string;
}

export interface SdPageProps {
	navigation?: SdNavigationProps;
}

export type SdPageParams = SdPageProps & SdPageSlots;
