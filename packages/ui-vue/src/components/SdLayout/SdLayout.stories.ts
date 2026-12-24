import type { Meta, StoryObj } from "@storybook/vue3-vite";
import SdLayout from "./SdLayout.vue";
import * as mocks from "./mocks";

const meta: Meta<typeof SdLayout> = {
	title: "Sd/Layout",
	component: SdLayout,
};

export default meta;

export const defaults: StoryObj<typeof meta> = { args: mocks.defaults };
