import { render } from "vitest-browser-vue";
import { expect, test } from "vitest";
import { page } from "vitest/browser";
import SdPageShipmentsList from "./SdPageShipmentsList.vue";
import { defaults } from "./mocks";

test("renders as expected", async () => {
	await render(SdPageShipmentsList, { props: defaults });

	await expect
		.element(page.getByTestId("sd-page-shipments-list"))
		.toMatchScreenshot();
});
