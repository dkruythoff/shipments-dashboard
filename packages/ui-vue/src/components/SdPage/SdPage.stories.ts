import type { Meta, StoryObj } from "@storybook/vue3-vite";
import SdPage from "./SdPage.vue";
import * as mocks from "./mocks";

const meta: Meta<typeof SdPage> = {
	title: "Sd/Page",
	component: SdPage,
	render: (args) => ({
		setup() {
			return { args };
		},
		components: { SdPage },
		template: `<SdPage v-bind="args">
    <template v-if="${"default" in args}">${args["default"]}</template>
    <template v-if="${"header" in args}" #header>${args["header"]}</template>
    </SdPage>`,
	}),
};

export default meta;

export const defaultStory: StoryObj<typeof meta> = { args: mocks.defaults };
