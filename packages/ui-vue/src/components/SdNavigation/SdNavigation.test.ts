import { render } from "vitest-browser-vue";
import { expect, test, vi } from "vitest";
import { page } from "vitest/browser";
import SdNavigation from "./SdNavigation.vue";
import { defaults } from "./mocks";

test("renders as expected", async () => {
	const props = defaults(vi.fn());
	await render(SdNavigation, { props });

	await page.getByRole("button").click();
	expect(props.nodes[1].action).toHaveBeenCalled();

	await expect.element(page.getByTestId("sd-navigation")).toMatchScreenshot();
});
