// Screenshot script for Free API Compass (not part of the shipped app).
// Usage: node scripts/screenshot.cjs  (dev server must be on :3300)
// Takes: 01-dashboard.png, 02-live-check.png (after Check All), 03-compare.png.
const { chromium } = require("playwright-core");
const path = require("path");

(async () => {
  const browser = await chromium.launch({
    executablePath: path.join(
      process.env.HOME,
      ".cache/ms-playwright/chromium_headless_shell-1148/chrome-linux/headless_shell",
    ),
    args: ["--no-sandbox"],
  });
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  const out = path.join(__dirname, "..", "public", "screenshots");

  await page.goto("http://localhost:3300/", { waitUntil: "domcontentloaded", timeout: 30000 });
  await page.waitForTimeout(2500);
  await page.screenshot({ path: path.join(out, "01-dashboard.png") });

  await page.click('button:has-text("Check all APIs live")');
  await page.waitForSelector("text=live ·", { timeout: 120000 });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: path.join(out, "02-live-check.png") });

  // Shortlist the first two cards, then screenshot the compare table.
  const compareButtons = page.locator('button:has-text("Compare")');
  await compareButtons.nth(0).click();
  await compareButtons.nth(1).click();
  await page.waitForTimeout(1200);
  await page.evaluate(() => {
    const els = [...document.querySelectorAll("h2")];
    els.find((e) => e.textContent.includes("Compare your shortlist"))?.scrollIntoView({ block: "center" });
  });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: path.join(out, "03-compare.png") });

  await browser.close();
  console.log("screenshots done");
})();
