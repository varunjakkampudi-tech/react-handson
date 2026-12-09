import assert from "node:assert/strict";
import { chromium } from "playwright";
import { preview } from "vite";

const server = await preview({ preview: { host: "127.0.0.1", port: 0 } });
try {
  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || undefined,
  });
  try {
    const page = await browser.newPage();
    const { port } = server.httpServer.address();
    const response = await page.goto("http://127.0.0.1:" + port + "/#portals");
    assert.equal(response.status(), 200);

    const opener = page.getByRole("button", { name: "Open modal (via Portal)" });
    const modal = page.getByRole("dialog", { name: "Portal example" });
    const close = modal.getByRole("button", { name: "Close" });
    const hasFocus = (locator) => locator.evaluate((element) => document.activeElement === element);

    await opener.focus();
    await page.keyboard.press("Enter");
    await modal.waitFor({ state: "visible", timeout: 4000 });
    assert.equal(await modal.evaluate((element) => element.parentElement === document.body), true);
    assert.equal(await hasFocus(close), true, "opening moves focus inside the modal");

    await opener.evaluate((element) => element.focus());
    assert.equal(await hasFocus(close), true, "the modal makes the background inert");
    await page.keyboard.press("Escape");
    await modal.waitFor({ state: "hidden", timeout: 4000 });
    assert.equal(await hasFocus(opener), true, "Escape returns focus to the trigger");

    await page.keyboard.press("Space");
    await modal.waitFor({ state: "visible", timeout: 4000 });
    assert.equal(await hasFocus(close), true, "reopening works with the keyboard");
    await page.keyboard.press("Enter");
    await modal.waitFor({ state: "hidden", timeout: 4000 });
    assert.equal(await hasFocus(opener), true, "Close returns focus to the trigger");
    console.log("Accessible portal keyboard, focus, inert background and DOM placement verified.");
  } finally {
    await browser.close();
  }
} finally {
  await new Promise((resolve, reject) => {
    server.httpServer.close((error) => error ? reject(error) : resolve());
  });
}
