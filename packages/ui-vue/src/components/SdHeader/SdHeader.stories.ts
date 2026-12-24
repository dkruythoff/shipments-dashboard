import type { Meta, StoryObj } from "@storybook/vue3-vite";
import SdHeader from "./SdHeader.vue";
import * as mocks from "./mocks";

const meta: Meta<typeof SdHeader> = {
	title: "Sd/Header",
	component: SdHeader,
};

export default meta;

export const defaultStory: StoryObj<typeof meta> = { args: mocks.defaults };
