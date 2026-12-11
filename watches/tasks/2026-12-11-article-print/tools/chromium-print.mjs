// usage: node chromium-print.mjs <url> <out.pdf> [waitMs]
import { chromium } from "/Users/martin/Develop/slidev/stem/work2/node_modules/playwright-chromium/index.mjs";
const [url, out, waitMs = "12000"] = process.argv.slice(2);
const browser = await chromium.launch();
try {
  const context = await browser.newContext({ viewport: { width: 1900, height: 1000 } });
  const page = await context.newPage();
  page.on("pageerror", (error) => console.error("pageerror:", error.message));
  await page.goto(url, { waitUntil: "load" });
  await page.waitForTimeout(Number(waitMs));
  // what Chrome's dialog does at its default: letter, default margins, backgrounds on
  await page.pdf({ path: out, format: "Letter", printBackground: true, margin: { top: "0.4in", bottom: "0.4in", left: "0.4in", right: "0.4in" } });
  console.log("wrote", out);
} finally { await browser.close(); }
