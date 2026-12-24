import { render } from "vitest-browser-vue";
import { expect, test } from "vitest";
import { page } from "vitest/browser";
import SdPage from "./SdPage.vue";
import { defaults, defaultSlots } from "./mocks";
import type { VNode } from "vue";

type MockSLots = { [key: string]: (() => VNode[]) | string | undefined };

test("renders as expected", async () => {
	await render(SdPage, { props: defaults, slots: defaultSlots as MockSLots });

	await expect.element(page.getByTestId("sd-page")).toMatchScreenshot();
});
