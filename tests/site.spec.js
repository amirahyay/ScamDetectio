const { test, expect } = require("@playwright/test");

const pages = ["index", "analyse", "learn", "chatbot", "about", "feedback"];

for (const name of pages) {
  test(`${name}.html loads`, async ({ page }) => {
    const res = await page.goto(`/${name}.html`);
    expect(res.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
  });
}

test("robot button opens chat and Expand goes to chatbot page", async ({ page }) => {
  await page.goto("/index.html");
  await page.getByRole("button", { name: "Chat with AI" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.getByRole("link", { name: "Expand" }).click();
  await expect(page).toHaveURL(/chatbot\.html/);
});

test("home example buttons switch the message", async ({ page }) => {
  await page.goto("/index.html");
  await page.getByRole("button", { name: "Bank email" }).click();
  await expect(page.locator("#demo-sms")).toContainText("unusual login");
});
