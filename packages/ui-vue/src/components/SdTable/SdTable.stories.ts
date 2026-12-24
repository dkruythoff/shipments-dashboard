import type { Meta, StoryObj } from "@storybook/vue3-vite";
import SdTable from "./SdTable.vue";
import * as mocks from "./mocks";

const meta: Meta<typeof SdTable> = {
	title: "Sd/Table",
	component: SdTable,
};

export default meta;

export const defaults: StoryObj<typeof meta> = { args: mocks.defaults };
