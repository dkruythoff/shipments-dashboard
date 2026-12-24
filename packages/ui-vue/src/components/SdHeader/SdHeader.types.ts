import type { VNode } from "vue";

export interface SdHeaderSlots {
	default?: (() => VNode[]) | string;
}
