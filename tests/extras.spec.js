const { test, expect } = require("@playwright/test");

test("footer link goes to the privacy section", async ({ page }) => {
  await page.goto("/index.html");
  await page.getByRole("link", { name: "Privacy and limits" }).click();
  await expect(page).toHaveURL(/about\.html#privacy/);
  await expect(page.getByRole("heading", { name: "Privacy and limits" })).toBeVisible();
});

test("404 page has its heading and a way home", async ({ page }) => {
  await page.goto("/404.html");
  await expect(page.locator("h1")).toContainText("cannot find");
  await expect(page.getByRole("link", { name: "Go to the home page" })).toBeVisible();
});

test("red flag check counts ticks", async ({ page }) => {
  await page.goto("/index.html");
  const boxes = page.getByRole("checkbox");
  await boxes.nth(0).check();
  await boxes.nth(1).check();
  await expect(page.locator("#flag-pill")).toHaveText("2 red flags");
  await page.getByRole("button", { name: "Clear ticks" }).click();
  await expect(page.locator("#flag-pill")).toHaveText("0 red flags");
});
