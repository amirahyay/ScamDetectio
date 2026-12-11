const { test, expect } = require("@playwright/test");

test("scammed section is on the home page", async ({ page }) => {
  await page.goto("/index.html");
  await expect(page.getByRole("heading", { name: /been scammed/ })).toBeVisible();
  await expect(page.getByRole("link", { name: "File a police report" })).toBeVisible();
});

test("back to top button appears and works", async ({ page }) => {
  await page.goto("/index.html");
  const btn = page.getByRole("button", { name: "Back to top" });
  await expect(btn).toBeHidden();
  await page.evaluate(() => window.scrollTo(0, 1500));
  await expect(btn).toBeVisible();
  await btn.click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(50);
});
