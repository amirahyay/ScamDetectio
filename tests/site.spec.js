const { test, expect } = require("@playwright/test");

const pages = ["index", "analyse", "learn", "chatbot", "about", "feedback"];
const botpressInjectUrl = "https://cdn.botpress.cloud/webchat/v3.7/inject.js";
const botpressConfigUrl = "https://files.bpcontent.cloud/2026/12/20/14/20261220141036-AD1CE95W.js";
const botpressConfig = {
  botId: "test-bot-id",
  clientId: "test-client-id",
  configuration: {
    embeddedChatId: "bp-embedded-webchat",
    botName: "ScamDetection Assistant",
    botAvatar: "https://files.bpcontent.cloud/2026/12/20/14/20261220145342-ZEUAVLRQ.png",
    composerPlaceholder: "Ask me about scams..."
  }
};

async function mockBotpressScripts(page) {
  await page.route(botpressInjectUrl, route => route.fulfill({
    contentType: "application/javascript",
    body: `window.botpress = {
      listeners: {},
      on(type, callback) {
        this.listeners[type] = this.listeners[type] || [];
        this.listeners[type].push(callback);
        return () => { this.listeners[type] = this.listeners[type].filter(listener => listener !== callback); };
      },
      config(options) { window.__botpressRuntimeConfig = options.configuration; },
      init(options) {
        window.__botpressInitCount = (window.__botpressInitCount || 0) + 1;
        window.__botpressInitOptions = options;
        const target = document.getElementById(options.configuration.embeddedChatId);
        const content = document.createElement("div");
        content.className = "mock-botpress-content";
        content.style.cssText = "display:flex;width:100%;height:100%;min-width:0;min-height:0";
        const input = document.createElement("textarea");
        input.setAttribute("aria-label", options.configuration.composerPlaceholder);
        input.placeholder = options.configuration.composerPlaceholder;
        content.appendChild(input);
        target.replaceChildren(content);
        (this.listeners["webchat:initialized"] || []).slice().forEach(callback => callback());
      }
    };`
  }));
  await page.route(botpressConfigUrl, route => route.fulfill({
    contentType: "application/javascript",
    body: `window.botpress.init(${JSON.stringify(botpressConfig)});`
  }));
}

for (const name of pages) {
  test(`${name}.html loads`, async ({ page }) => {
    await mockBotpressScripts(page);
    const res = await page.goto(`/${name}.html`);
    expect(res.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
  });
}

test("robot button opens chat and Expand goes to chatbot page", async ({ page }) => {
  await mockBotpressScripts(page);
  await page.goto("/index.html");
  await page.getByRole("button", { name: "Chat with AI" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page.getByRole("textbox", { name: "Ask me about scams..." })).toBeVisible();
  await page.getByRole("link", { name: "Expand" }).click();
  await expect(page).toHaveURL(/chatbot\.html/);
  await expect(page.getByRole("textbox", { name: "Ask me about scams..." })).toBeVisible();
});

test("embedded Webchat fills both targets and preserves the site's appearance and controls", async ({ page }) => {
  await mockBotpressScripts(page);
  const expectWebchatToFillTarget = async () => {
    const dimensions = await page.locator("#bp-embedded-webchat").evaluate(target => {
      const targetRect = target.getBoundingClientRect();
      const contentRect = target.querySelector(".mock-botpress-content").getBoundingClientRect();
      return [targetRect.width, targetRect.height, contentRect.width, contentRect.height];
    });
    expect(Math.abs(dimensions[0] - dimensions[2])).toBeLessThanOrEqual(1);
    expect(Math.abs(dimensions[1] - dimensions[3])).toBeLessThanOrEqual(1);
  };

  await page.goto("/index.html");
  await page.getByRole("button", { name: "Chat with AI" }).click();
  await expect(page.getByRole("textbox", { name: "Ask me about scams..." })).toBeVisible();
  await expectWebchatToFillTarget();
  await expect.poll(() => page.evaluate(() => window.__botpressRuntimeConfig.color)).toBe("#0b5f5a");
  await expect.poll(() => page.evaluate(() => window.__botpressInitOptions.configuration.botName)).toBe("ScamDetection Assistant");
  await expect.poll(() => page.evaluate(() => window.__botpressInitOptions.configuration.botAvatar)).toContain("ZEUAVLRQ.png");

  await page.evaluate(() => { document.documentElement.dataset.theme = "dark"; });
  await expect.poll(() => page.evaluate(() => window.__botpressRuntimeConfig.themeMode)).toBe("dark");
  await expect.poll(() => page.evaluate(() => window.__botpressRuntimeConfig.color)).toBe("#4fd1c5");

  await page.getByRole("button", { name: "Close" }).click();
  await expect(page.getByRole("dialog")).toBeHidden();
  await page.getByRole("button", { name: "Chat with AI" }).click();
  await expect(page.getByRole("textbox", { name: "Ask me about scams..." })).toBeVisible();
  await expect.poll(() => page.evaluate(() => window.__botpressInitCount)).toBe(1);

  await page.goto("/chatbot.html");
  await expect(page.getByRole("textbox", { name: "Ask me about scams..." })).toBeVisible();
  await expectWebchatToFillTarget();
});

test("home example buttons switch the message", async ({ page }) => {
  await page.goto("/index.html");
  await page.getByRole("button", { name: "Bank email" }).click();
  await expect(page.locator("#demo-sms")).toContainText("unusual login");
});
