// usage: node webkit-print-media.mjs <url> <out.png> [waitMs]
import { webkit } from "/Users/martin/Develop/slidev/stem/work2/node_modules/playwright-webkit/index.mjs";
const [url, out, waitMs = "12000"] = process.argv.slice(2);
const browser = await webkit.launch();
try {
  const page = await (await browser.newContext({ viewport: { width: 1600, height: 1000 } })).newPage();
  page.on("pageerror", (error) => console.error("pageerror:", error.message));
  await page.goto(url, { waitUntil: "load" });
  await page.waitForTimeout(Number(waitMs));
  await page.setViewportSize({ width: 816, height: 1056 });
  await page.emulateMedia({ media: "print" });
  await page.evaluate(() => { dispatchEvent(new Event("beforeprint")); });
  await page.waitForTimeout(500);
  const info = await page.evaluate(() => {
    const frames = [...document.querySelectorAll(".article-figure-frame")];
    const content = document.querySelector(".wp-block-post-content p");
    return {
      header: getComputedStyle(document.querySelector("header.wp-block-template-part")).display,
      font: content ? getComputedStyle(content).fontSize : null,
      widest: Math.max(...frames.map((frame) => frame.getBoundingClientRect().width)),
      tallest: Math.max(...frames.map((frame) => frame.getBoundingClientRect().height)),
      frames: frames.length,
    };
  });
  console.log(JSON.stringify(info));
  await page.screenshot({ path: out, fullPage: true });
} finally { await browser.close(); }
