import { expect, test } from "@playwright/test";

test("the label focuses its field", async ({ page }) => {
  await page.goto("/");
  const field = page.getByRole("textbox", { name: "Name", exact: true });
  await page.locator("label", { hasText: "Name" }).click();
  await expect(field).toBeFocused();
});

test("keyboard focus and activation work with shared buttons", async ({ page }) => {
  await page.goto("/");
  const field = page.getByRole("textbox", { name: "Name", exact: true });
  const submit = page.getByRole("button", { name: "Submit" });
  const disabled = page.getByRole("button", { name: "Unavailable" });

  await page.keyboard.press("Tab");
  await expect(field).toBeFocused();
  await expect(field).toHaveCSS("outline-width", "3px");
  await field.fill("VHS");
  await page.keyboard.press("Tab");
  await expect(submit).toBeFocused();
  await expect(submit).toHaveCSS("background-color", "rgb(29, 39, 35)");
  await expect(disabled).toBeDisabled();
  await expect(disabled).toHaveCSS("opacity", "0.5");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\?name=VHS$/);
});

test("controls fit a small viewport", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Submit" })).toBeInViewport();
  expect(await page.locator("html").evaluate((root) => root.scrollWidth)).toBe(320);
});

test("shared controls match the visual baseline", async ({ page }) => {
  test.skip(
    process.platform !== "darwin" || process.arch !== "arm64",
    "Baseline uses macOS on Apple silicon",
  );
  await page.setViewportSize({ width: 800, height: 640 });
  await page.goto("/");
  await expect(
    page.locator("section").filter({ has: page.getByRole("heading", { name: "Shared controls" }) }),
  ).toHaveScreenshot("shared-controls.png");
});
