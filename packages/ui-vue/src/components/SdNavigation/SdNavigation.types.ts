interface SdNavigationNodeBase {
	active?: boolean;
	label: string;
}

interface SdNavigationNodeAction extends SdNavigationNodeBase {
	action: () => void;
	href?: never;
}

interface SdNavigationNodeLink extends SdNavigationNodeBase {
	action?: never;
	href: string;
}

type SdNavigationNode = SdNavigationNodeAction | SdNavigationNodeLink;

export interface SdNavigationProps {
	nodes: SdNavigationNode[];
}
