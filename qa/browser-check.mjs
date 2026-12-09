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
    const baseUrl = "http://127.0.0.1:" + port;
    const response = await page.goto(baseUrl + "/#portals");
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

    // Navigating to another lesson is a same-document hash change.
    await page.goto(baseUrl + "/#forms");
    const controlled = page.getByRole("textbox", { name: "Controlled (React owns the value)" });
    const uncontrolled = page.getByRole("textbox", { name: "Uncontrolled (DOM owns the value, read via ref)" });
    const status = page.getByRole("status");
    await controlled.waitFor({ state: "visible", timeout: 4000 });
    await uncontrolled.waitFor({ state: "visible", timeout: 4000 });
    await status.waitFor({ state: "attached", timeout: 4000 });
    const expectSubmission = async (count) => {
      const message = "Submission " + count + " recorded. Submitted values follow.";
      await page.getByText(message, { exact: true }).waitFor({ timeout: 4000 });
      assert.equal(await status.innerText(), message);
    };

    await controlled.fill("React state value");
    await uncontrolled.fill("Browser input value");
    await uncontrolled.press("Enter");
    await expectSubmission(1);
    const region = page.getByRole("region", { name: "Submitted values" });
    const data = region.locator("pre");
    assert.deepEqual(JSON.parse(await data.innerText()), {
      controlled: "React state value",
      uncontrolled: "Browser input value",
    });

    await controlled.fill("Updated React value");
    await controlled.press("Enter");
    await expectSubmission(2);
    assert.deepEqual(JSON.parse(await data.innerText()), {
      controlled: "Updated React value",
      uncontrolled: "Browser input value",
    });
    assert.equal(await uncontrolled.inputValue(), "Browser input value");
    await controlled.press("Enter");
    await expectSubmission(3);
    console.log("Accessible form names, keyboard submit, live status and both input models verified.");
  } finally {
    await browser.close();
  }
} finally {
  await new Promise((resolve, reject) => {
    server.httpServer.close((error) => error ? reject(error) : resolve());
  });
}
