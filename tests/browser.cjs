const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const fs = require("node:fs");
(async () => {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1000 },
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const base = "http://localhost:3100";
  await page.goto(base, { waitUntil: "networkidle" });
  await page.screenshot({ path: "artifacts/desktop-final.png" });
  for (const width of [320, 360, 390, 430, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await page.waitForTimeout(100);
    assert.equal(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      true,
      `overflow at ${width}`,
    );
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({ path: "artifacts/mobile-final.png" });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto(base + "/runway", { waitUntil: "networkidle" });
  await page.locator(".runway-stage").scrollIntoViewIfNeeded();
  await page.waitForTimeout(1100);
  await page.getByRole("button", { name: "Pause runway" }).click();
  const before = await page.locator(".look-caption").textContent();
  await page.getByRole("button", { name: "Next look", exact: true }).click();
  await page.waitForTimeout(700);
  assert.notEqual(await page.locator(".look-caption").textContent(), before);
  await page.locator(".runway-stage").focus();
  await page.keyboard.press("ArrowRight");
  await page.waitForTimeout(700);
  await page.screenshot({ path: "artifacts/runway-desktop.png" });
  await page.getByRole("button", { name: "Shop the full look" }).click();
  await page.getByRole("button", { name: /Add full look/ }).click();
  await page.getByText("Please choose a size for every piece.").waitFor();
  const selects = page.getByRole("dialog").locator("select");
  await selects.nth(0).selectOption("M");
  await selects.nth(1).selectOption("M");
  await selects.nth(2).selectOption("42");
  await page.getByRole("button", { name: /Add full look/ }).click();
  await page.getByText("Full look added to your bag.").waitFor();
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: /Open shopping bag/ }).click();
  await page.getByText(/^Full look savings/).waitFor();
  await page.keyboard.press("Escape");
  await page.reload({ waitUntil: "networkidle" });
  assert.match(
    await page
      .getByRole("button", { name: /Open shopping bag/ })
      .getAttribute("aria-label"),
    /3/,
  );
  await page.goto(base + "/shop", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: /Filters/ }).click();
  await page.getByLabel(/Category/).selectOption("Trousers");
  assert.equal(await page.locator(".product-card").count(), 7);
  await page.getByLabel("Sort products").selectOption("high");
  await page.locator(".product-card .wish").first().click();
  await page.goto(base + "/wishlist", { waitUntil: "networkidle" });
  assert.equal(await page.locator(".product-card").count(), 1);
  await page.getByRole("button", { name: "Search products" }).click();
  await page.getByRole("textbox", { name: "Search catalog" }).fill("Burgundy");
  await page.waitForTimeout(350);
  assert.equal(await page.locator(".search-results>a").count(), 3);
  await page.keyboard.press("Escape");
  await page.goto(base + "/checkout", { waitUntil: "networkidle" });
  for (const [label, value] of [
    ["First name", "Demo"],
    ["Last name", "Guest"],
    ["Email", "demo@example.com"],
    ["Phone", "0771234567"],
    ["Street address", "123 Sample Street"],
    ["City", "Colombo"],
    ["District", "Colombo"],
    ["Postal code", "00100"],
  ])
    await page.getByLabel(label, { exact: true }).fill(value);
  await page.getByRole("button", { name: "Place demo order" }).click();
  await page.getByText(/Demo order FORM-/).waitFor();
  assert.match(page.url(), /order-confirmation/);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(base + "/runway", { waitUntil: "networkidle" });
  await page.locator(".runway-stage").scrollIntoViewIfNeeded();
  await page.waitForTimeout(1000);
  await page.screenshot({ path: "artifacts/runway-mobile.png" });
  await page.locator('.runway-model[tabindex="0"]').click();
  await page.locator('.hotspot').nth(1).click();
  assert.equal(await page.locator('.hotspot').nth(1).getAttribute('class'), 'hotspot active');
  await page.keyboard.press('Escape');
  assert.equal(await page.getByRole('dialog').count(), 0);
  const reduced = await browser.newPage({
    reducedMotion: "reduce",
    viewport: { width: 390, height: 844 },
  });
  await reduced.goto(base + "/runway", { waitUntil: "networkidle" });
  const initial = await reduced.locator(".look-caption").textContent();
  await reduced.waitForTimeout(5200);
  assert.equal(await reduced.locator(".look-caption").textContent(), initial);
  await reduced.close();
  assert.equal(errors.length, 0, errors.join("\n"));
  fs.writeFileSync(
    "artifacts/browser-results.json",
    JSON.stringify(
      { passed: true, widths: [320, 360, 390, 430, 768, 1024, 1440, 1920], errors },
      null,
      2,
    ),
  );
  console.log(
    "PASS: responsive widths, runway navigation, required sizes, bundle/cart persistence, filters/sort, wishlist, search, demo checkout, reduced motion.",
  );
  await browser.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
