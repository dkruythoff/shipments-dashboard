import type { Meta, StoryObj } from "@storybook/vue3-vite";
import { fn } from "storybook/test";
import SdNavigation from "./SdNavigation.vue";
import * as mocks from "./mocks";

const meta: Meta<typeof SdNavigation> = {
	title: "Sd/Navigation",
	component: SdNavigation,
};

export default meta;

export const defaults: StoryObj<typeof meta> = { args: mocks.defaults(fn()) };
