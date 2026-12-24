import type { Meta, StoryObj } from "@storybook/vue3-vite";
import SdPageShipmentsList from "./SdPageShipmentsList.vue";
import * as mocks from "./mocks";

const meta: Meta<typeof SdPageShipmentsList> = {
	title: "Sd/PageShipmentsList",
	component: SdPageShipmentsList,
};

export default meta;

export const defaultStory: StoryObj<typeof meta> = { args: mocks.defaults };
