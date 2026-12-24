import { render } from "vitest-browser-vue";
import { expect, test } from "vitest";
import { page } from "vitest/browser";
import SdLayout from "./SdLayout.vue";
import { defaults } from "./mocks";
import type { VNode } from "vue";

type MockSLots = { [key: string]: (() => VNode[]) | string | undefined };

test("renders as expected", async () => {
	await render(SdLayout, {
		slots: defaults as MockSLots,
	});

	await expect.element(page.getByTestId("sd-layout")).toMatchScreenshot();
});
