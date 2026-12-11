import { chromium } from "/Users/martin/Develop/slidev/stem/work2/node_modules/playwright-chromium/index.mjs";
const [base, prefix] = process.argv.slice(2);
const browser = await chromium.launch();
const page = await (await browser.newContext({ viewport: { width: 1400, height: 900 }, reducedMotion: "reduce" })).newPage();
await page.goto(`${base}/article/1/`, { waitUntil: "load" });
await page.waitForTimeout(8000);
const frames = page.locator(".article-figure-frame");
for (const index of [2, 7, 12]) {
  await frames.nth(index).scrollIntoViewIfNeeded();
  await page.waitForTimeout(2500);
  await frames.nth(index).screenshot({ path: `${prefix}-${index}.png` });
}
await browser.close();
