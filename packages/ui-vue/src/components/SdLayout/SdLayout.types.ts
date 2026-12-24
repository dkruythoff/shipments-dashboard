import type { VNode } from "vue";

export interface SdLayoutSlots {
	header?: (() => VNode[]) | string;
	aside?: (() => VNode[]) | string;
	main?: (() => VNode[]) | string;
}
