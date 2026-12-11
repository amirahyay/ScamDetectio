const { test, expect } = require("@playwright/test");

test.beforeEach(async ({ page }) => {
  await page.goto("/index.html");
  await page.locator("#set-fab").click();
  await expect(page.getByRole("dialog", { name: "Settings" })).toBeVisible();
});

test("text size buttons change the size", async ({ page }) => {
  await page.getByRole("button", { name: "Make text larger" }).click();
  await expect(page.locator("html")).toHaveCSS("font-size", "18.4px");
  await page.getByRole("button", { name: "Make text smaller" }).click();
  await expect(page.locator("html")).toHaveCSS("font-size", "16px");
});

test("dark theme and high contrast switch on", async ({ page }) => {
  await page.getByRole("button", { name: "Dark" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByLabel("High contrast").check();
  await expect(page.locator("html")).toHaveAttribute("data-contrast", "high");
});

test("reset puts everything back", async ({ page }) => {
  await page.getByRole("button", { name: "Make text larger" }).click();
  await page.getByLabel("High contrast").check();
  await page.getByRole("button", { name: "Reset to default" }).click();
  await expect(page.locator("html")).not.toHaveAttribute("data-contrast", "high");
  await expect(page.locator("#set-size-name")).toHaveText("Normal");
});
