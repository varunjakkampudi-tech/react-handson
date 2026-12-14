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

    await page.goto(baseUrl + "/#context");
    const themeToggle = page.getByRole("button", { name: "Dark theme", exact: true });
    assert.equal(await themeToggle.count(), 1, "theme toggle has a stable accessible name");
    assert.equal(await themeToggle.getAttribute("aria-pressed"), "false");
    await themeToggle.focus();
    await page.keyboard.press("Space");
    assert.equal(await themeToggle.getAttribute("aria-pressed"), "true");
    assert.equal(await hasFocus(themeToggle), true);
    await page.keyboard.press("Enter");
    assert.equal(await themeToggle.getAttribute("aria-pressed"), "false");
    assert.equal(await hasFocus(themeToggle), true);
    console.log("Context theme toggle exposes its state with a stable name and keyboard focus.");

    await page.goto(baseUrl + "/#conditional-lists");
    const remove = (item) => page.getByRole("button", { name: "Remove " + item, exact: true });
    const listLoadingToggle = page.getByRole("button", { name: "Toggle loading" });
    await listLoadingToggle.waitFor({ state: "visible", timeout: 4000 });
    assert.equal(await remove("Eggs").count(), 1, "each removal control names its item");
    await remove("Eggs").press("Enter");
    assert.equal(await remove("Eggs").count(), 0);
    assert.equal(await hasFocus(remove("Bread")), true, "middle removal focuses the next row");
    await remove("Bread").press("Space");
    assert.equal(await hasFocus(remove("Milk")), true, "last-row removal focuses the previous row");
    await remove("Milk").press("Enter");
    assert.equal(await hasFocus(listLoadingToggle), true, "empty-list removal returns focus to the remaining control");
    assert.equal(await page.getByText("No items left!").isVisible(), true);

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
    await page.goto(baseUrl + "/#custom-hooks");
    const togglePanel = page.getByRole("button", { name: /via useToggle/ });
    await togglePanel.waitFor({ state: "visible", timeout: 4000 });
    assert.equal(await togglePanel.getAttribute("aria-expanded"), "false", "collapsed state is announced");
    const panelId = await togglePanel.getAttribute("aria-controls");
    assert.ok(panelId, "the toggle identifies its controlled content");
    const panel = page.getByText(/^Panel content/);
    assert.equal(await panel.getAttribute("id"), panelId);
    const originalPanel = await panel.elementHandle();
    assert.ok(originalPanel, "the controlled element remains mounted when hidden");
    assert.equal(await originalPanel.isVisible(), false);
    await togglePanel.press("Enter");
    assert.equal(await togglePanel.getAttribute("aria-expanded"), "true");
    assert.equal(await originalPanel.isVisible(), true);
    assert.equal(await hasFocus(togglePanel), true);
    await togglePanel.press("Space");
    assert.equal(await togglePanel.getAttribute("aria-expanded"), "false");
    assert.equal(await originalPanel.isVisible(), false);
    assert.equal(await originalPanel.evaluate((element) => element.isConnected), true);
    assert.equal(await hasFocus(togglePanel), true);
    console.log("Custom hook disclosure state, controlled content and keyboard focus verified.");

    await page.goto(baseUrl + "/#useref");
    const refDraft = page.getByRole("textbox", { name: "Draft text" });
    const saveDraft = page.getByRole("button", { name: "Remember draft" });
    const restoreDraft = page.getByRole("button", { name: "Restore remembered draft" });
    await refDraft.waitFor({ state: "visible", timeout: 4000 });
    await refDraft.fill("Unsaved");
    await restoreDraft.press("Enter");
    assert.equal(await refDraft.inputValue(), "Unsaved", "restore is a no-op before a draft is saved");
    await refDraft.fill("First draft");
    await saveDraft.press("Enter");
    await refDraft.fill("Later draft");
    await restoreDraft.press("Enter");
    assert.equal(await refDraft.inputValue(), "First draft", "the mutable snapshot survives React renders");
    assert.equal(await hasFocus(refDraft), true, "focus returns to the editable field");
    await refDraft.fill("");
    await saveDraft.press("Enter");
    await refDraft.fill("Restore over this");
    await restoreDraft.press("Enter");
    assert.equal(await refDraft.inputValue(), "", "a remembered empty string is not an absent snapshot");
    console.log("Named ref input, persistent empty/nonempty snapshots, keyboard restore and focus verified.");

    await page.goto(baseUrl + "/#lifting-state");
    const celsius = page.getByRole("textbox", { name: "Celsius", exact: true });
    const fahrenheit = page.getByRole("textbox", { name: "Fahrenheit", exact: true });
    await celsius.waitFor({ state: "visible", timeout: 4000 });
    assert.equal(await celsius.inputValue(), "20");
    assert.equal(await fahrenheit.inputValue(), "68");
    await fahrenheit.fill("70.5");
    assert.equal(await fahrenheit.inputValue(), "70.5", "editing Fahrenheit preserves the exact input");
    assert.equal(await celsius.inputValue(), "21.39");
    await celsius.fill("");
    assert.equal(await celsius.inputValue(), "");
    assert.equal(await fahrenheit.inputValue(), "", "clearing either field clears the conversion");
    await celsius.pressSequentially("-");
    assert.equal(await celsius.inputValue(), "-", "retain incomplete signed draft");
    assert.equal(await fahrenheit.inputValue(), "");
    await celsius.pressSequentially("40");
    assert.equal(await fahrenheit.inputValue(), "-40");
    await fahrenheit.fill("");
    await fahrenheit.pressSequentially(".");
    assert.equal(await fahrenheit.inputValue(), ".");
    assert.equal(await celsius.inputValue(), "");
    await fahrenheit.pressSequentially("5");
    assert.equal(await celsius.inputValue(), "-17.5");
    console.log("Named temperature inputs, bidirectional decimal conversion and clear verified.");

    await page.goto(baseUrl + "/#conditional-lists");
    const loadingToggle = page.getByRole("button", { name: "Toggle loading" });
    const loadingStatus = page.getByRole("status");
    await loadingStatus.waitFor({ state: "visible", timeout: 4000 });
    assert.equal(await loadingStatus.innerText(), "Data ready.");

    const initialStatusNode = await loadingStatus.elementHandle();
    try {
      await loadingToggle.focus();
      await loadingToggle.press("Enter");
      assert.equal(await loadingStatus.innerText(), "Loading…");
      assert.equal(await hasFocus(loadingToggle), true, "the loading toggle keeps keyboard focus");
      assert.equal(await loadingStatus.evaluate((current, initial) => current === initial, initialStatusNode), true);

      await loadingToggle.press("Space");
      assert.equal(await loadingStatus.innerText(), "Data ready.");
      assert.equal(await hasFocus(loadingToggle), true, "the ready state keeps keyboard focus");
      assert.equal(await loadingStatus.evaluate((current, initial) => current === initial, initialStatusNode), true);
    } finally {
      await initialStatusNode.dispose();
    }
    console.log("Persistent conditional-rendering status and keyboard focus verified.");

    const effects = await browser.newPage();
    try {
      // Pause page time so the two requests overlap without wall-clock races.
      await effects.clock.install({ time: new Date("2026-01-01T00:00:00Z") });
      await effects.clock.pauseAt(new Date("2026-01-01T00:01:00Z"));
      await effects.goto(baseUrl + "/#useeffect");
      const postId = effects.getByRole("textbox", { name: "Post ID", exact: true });
      const result = effects.getByRole("status");
      await postId.waitFor({ state: "visible", timeout: 4000 });
      assert.equal(await postId.inputValue(), "1");
      await postId.fill("");
      assert.equal(await result.innerText(), "Enter a positive whole-number post ID.");
      await postId.fill("9007199254740992");
      assert.equal(await result.innerText(), "Enter a positive whole-number post ID.");
      await postId.fill("2");
      assert.equal(await result.innerText(), "Loading...");
      await effects.clock.runFor(200);
      await postId.fill("3");
      await effects.clock.runFor(200);
      assert.equal(await result.innerText(), "Loading...", "superseded result must not update the status");
      await effects.clock.runFor(200);
      assert.equal(await result.innerText(), "Post #3 title (simulated fetch)");
      assert.equal(await hasFocus(postId), true, "status updates preserve input focus");
    } finally {
      await effects.close();
    }
    console.log("Named post ID, invalid drafts and stale effect cleanup verified.");

    await page.goto(baseUrl + "/#react-router");
    const lessonTopics = page.getByRole("navigation", { name: "React lessons" });
    const lessonRouter = page.getByRole("navigation", { name: "Router example" });
    await lessonTopics.waitFor({ state: "visible", timeout: 4000 });
    await lessonRouter.waitFor({ state: "visible", timeout: 4000 });
    const currentRoute = lessonRouter.locator('a[aria-current="page"]');
    assert.equal(await currentRoute.count(), 1);
    assert.equal(await currentRoute.innerText(), "Home");
    const product = lessonRouter.getByRole("link", { name: "Product 2" });
    await product.focus();
    await product.press("Enter");
    await page.getByText("Viewing product #2", { exact: true }).waitFor();
    assert.equal(await currentRoute.count(), 1);
    assert.equal(await currentRoute.innerText(), "Product 2");
    assert.equal(new URL(page.url()).hash, "#react-router", "memory router does not navigate the lesson shell");
    await lessonRouter.getByRole("button", { name: "Go back" }).press("Enter");
    await page.getByText("Home page.", { exact: true }).waitFor();
    assert.equal(await currentRoute.innerText(), "Home");
    console.log("Named lesson and demo navigation, current route, keyboard and history verified.");

    await page.goto(baseUrl + "/#error-boundary");
    const boundaryAction = page.getByRole("button", { name: "Render a component that throws" });
    const resetBoundary = page.getByRole("button", { name: "Reset example" });
    const boundaryNotice = page.getByRole("alert");
    const healthyExample = page.getByText("Nothing has crashed yet.", { exact: true });
    const topicLink = page.getByRole("link", { name: "Error Boundaries", exact: true });
    await healthyExample.waitFor({ timeout: 4000 });
    await boundaryAction.focus();
    for (let cycle = 0; cycle < 2; cycle++) {
      await page.keyboard.press("Enter");
      await boundaryNotice.waitFor({ timeout: 4000 });
      assert.equal(await boundaryNotice.innerText(), "The example component crashed.");
      assert.equal(await hasFocus(resetBoundary), true, "crashing preserves focus on the action");
      await page.keyboard.press("Space");
      await healthyExample.waitFor({ timeout: 4000 });
      assert.equal(await boundaryNotice.count(), 0);
      assert.equal(await hasFocus(boundaryAction), true, "reset preserves focus on the action");
      assert.equal(await topicLink.getAttribute("aria-current"), "location", "reset stays on the same lesson");
    }
    console.log("Render boundary fallback, repeated keyboard reset and stable focus verified.");

    // Every fragment must keep the lesson within a compact viewport.
    const mobile = await browser.newPage({ viewport: { width: 320, height: 640 } });
    try {
      await mobile.goto(baseUrl + "/#jsx");
      const topicNav = mobile.locator("nav.topics");
      const links = await topicNav.getByRole("link").evaluateAll((items) => items.map((item) => item.hash));
      assert.ok(links.length > 0);
      const overflowing = [];
      for (const hash of links) {
        await mobile.goto(baseUrl + "/" + hash);
        await topicNav.locator(`a[href="${hash}"][aria-current="location"]`).waitFor({ timeout: 4000 });
        const fits = await mobile.getByRole("main").evaluate((main) => {
          const bounds = main.getBoundingClientRect();
          return document.documentElement.scrollWidth <= window.innerWidth &&
            bounds.left >= 0 && bounds.right <= window.innerWidth;
        });
        if (!fits) overflowing.push(hash);
      }
      assert.deepEqual(overflowing, [], "lessons must not require page-level horizontal scrolling");

      await mobile.goto(baseUrl + "/" + links[0]);
      await topicNav.getByRole("link").first().and(mobile.locator('[aria-current="location"]')).waitFor();
      const firstLink = topicNav.getByRole("link").first();
      const lastLink = topicNav.getByRole("link").last();
      await firstLink.focus();
      for (let index = 1; index < links.length; index++) await mobile.keyboard.press("Tab");
      assert.equal(await hasFocus(lastLink), true);
      await mobile.keyboard.press("Enter");
      assert.equal(await hasFocus(lastLink), true);
      await lastLink.and(mobile.locator('[aria-current="location"]')).waitFor();
      assert.ok(await topicNav.evaluate((nav) => nav.scrollHeight > nav.clientHeight && nav.scrollTop > 0),
        "keyboard focus reaches topics in the bounded navigation area");
      console.log("All lesson fragments fit at 320px; compact topic navigation remains keyboard-reachable.");
    } finally {
      await mobile.close();
    }

    await page.goto(baseUrl + "/#forwardref");
    const sampleInput = page.getByRole("textbox", { name: "Example input", exact: true });
    await sampleInput.waitFor({ timeout: 4000 });
    await page.getByText("Example input", { exact: true }).click();
    assert.equal(await hasFocus(sampleInput), true, "the visible label focuses the input");
    await sampleInput.fill("keep until cleared");
    await page.getByRole("button", { name: "Focus", exact: true }).click();
    assert.equal(await hasFocus(sampleInput), true);
    assert.equal(await sampleInput.inputValue(), "keep until cleared");
    await page.getByRole("button", { name: "Clear", exact: true }).click();
    assert.equal(await sampleInput.inputValue(), "");
    console.log("Imperative ref input has a visible label; focus and clear still work.");

    const chunkPattern = /\/assets\/HeavyPanel-[^/?]+\.js(?:\?.*)?$/;
    let requestCount = 0;
    let release;
    const waitForRelease = new Promise((resolve) => { release = resolve; });
    await page.route(chunkPattern, async (route) => {
      requestCount += 1;
      await waitForRelease;
      await route.continue();
    });
    await page.goto(baseUrl + "/#lazy-suspense");
    const loadPanel = page.getByRole("button", { name: "Load heavy panel" });
    await loadPanel.waitFor({ state: "visible", timeout: 4000 });
    assert.equal(requestCount, 0, "the lazy panel chunk is not requested on page load");
    try {
      const [chunkRequest] = await Promise.all([
        page.waitForRequest(chunkPattern, { timeout: 4000 }),
        loadPanel.click(),
      ]);
      assert.equal(chunkRequest.resourceType(), "script");
      const loading = page.getByRole("status");
      await loading.waitFor({ state: "visible", timeout: 4000 });
      assert.equal(await loading.innerText(), "Loading chunk...");
    } finally {
      release();
    }
    await page.getByText("Heavy panel loaded!", { exact: true }).waitFor({ state: "visible", timeout: 4000 });
    assert.equal(requestCount, 1, "clicking Load heavy panel requests the chunk exactly once");
    console.log("Real on-demand panel chunk and Suspense fallback verified.");

    // A new document gets a new React.lazy cache. A failed module must not
    // take the lesson navigation down, and a reload can fetch it again.
    const offlinePage = await browser.newPage();
    try {
      await offlinePage.route(chunkPattern, (route) => route.abort("failed"));
      await offlinePage.goto(baseUrl + "/#lazy-suspense");
      await offlinePage.getByRole("button", { name: "Load heavy panel" }).click();
      const errorNotice = offlinePage.getByRole("alert");
      await errorNotice.waitFor({ state: "visible", timeout: 4000 });
      assert.match(await errorNotice.innerText(), /panel could not load/i);
      const reload = offlinePage.getByRole("button", { name: "Reload lesson" });
      assert.equal(await reload.isVisible(), true);
      const jsx = offlinePage.getByRole("link", { name: "JSX", exact: true });
      await jsx.click();
      await jsx.and(offlinePage.locator('[aria-current="location"]')).waitFor({ state: "visible", timeout: 4000 });
      await offlinePage.getByRole("link", { name: "Lazy Loading & Suspense" }).click();
      await offlinePage.getByRole("button", { name: "Load heavy panel" }).click();
      await errorNotice.waitFor({ state: "visible", timeout: 4000 });
      await offlinePage.unroute(chunkPattern);
      await Promise.all([offlinePage.waitForEvent("load"), reload.click()]);
      assert.equal(new URL(offlinePage.url()).hash, "#lazy-suspense");
      await offlinePage.getByRole("button", { name: "Load heavy panel" }).click();
      await offlinePage.getByText("Heavy panel loaded!", { exact: true }).waitFor({ state: "visible", timeout: 4000 });
      console.log("Rejected chunk is isolated; app navigation and clean reload recovery verified.");
    } finally {
      await offlinePage.close();
    }

  } finally {
    await browser.close();
  }
} finally {
  await new Promise((resolve, reject) => {
    server.httpServer.close((error) => error ? reject(error) : resolve());
  });
}
