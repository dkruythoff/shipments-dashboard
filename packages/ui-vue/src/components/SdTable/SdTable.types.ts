export interface SdTableRow {
	cells: Array<string | number>;
	[key: string]: unknown;
}

export interface SdTableProps {
	body: SdTableRow[];
	foot?: SdTableRow[];
	head?: SdTableRow[];
}
