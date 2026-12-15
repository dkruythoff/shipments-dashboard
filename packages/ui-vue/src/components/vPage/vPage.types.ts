import type { VNode } from "vue";
import type { vNavigationProps } from "../vNavigation";

export interface vPageSlots {
  default?: (() => VNode[]) | string;
  header?: (() => VNode[]) | string;
}

export interface vPageProps {
  navigation?: vNavigationProps;
}

export type vPageParams = vPageProps & vPageSlots;
