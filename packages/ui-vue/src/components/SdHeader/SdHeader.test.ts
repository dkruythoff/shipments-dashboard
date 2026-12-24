import { render } from "vitest-browser-vue";
import { expect, test } from "vitest";
import { page } from "vitest/browser";
import SdHeader from "./SdHeader.vue";
import { defaults } from "./mocks";

test("renders as expected", async () => {
	await render(SdHeader, { props: defaults });

	await expect.element(page.getByTestId("sd-header")).toMatchScreenshot();
});
