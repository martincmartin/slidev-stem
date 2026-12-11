import { chromium } from "/Users/martin/Develop/slidev/stem/work2/node_modules/playwright-chromium/index.mjs";
import { firefox } from "/Users/martin/Develop/slidev/stem/work2/node_modules/playwright-firefox/index.mjs";
import { webkit } from "/Users/martin/Develop/slidev/stem/work2/node_modules/playwright-webkit/index.mjs";
for (const [name, engine] of Object.entries({ chromium, firefox, webkit })) {
  const browser = await engine.launch();
  const page = await (await browser.newContext({ viewport: { width: 1400, height: 900 } })).newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(process.argv[2], { waitUntil: "load" });
  await page.waitForTimeout(8000);
  const result = await page.evaluate(() => [...document.querySelectorAll(".article-figure-frame")].map((frame) => {
    const style = getComputedStyle(frame);
    const scale = Number(style.getPropertyValue("--figure-screen-scale"));
    const want = parseFloat(style.getPropertyValue("--figure-crop-width")) * scale;
    const slide = frame.querySelector(".article-figure-slide");
    const slideRect = slide.firstElementChild.getBoundingClientRect();
    const frameRect = frame.getBoundingClientRect();
    return { want: Math.round(want), got: Math.round(frameRect.width), box: Math.round(frame.parentElement.closest("[data-article-figure]").getBoundingClientRect().width), slideScale: +(slideRect.width / 980).toFixed(3), scale: +scale.toFixed(3) };
  }));
  const bad = result.filter((r) => Math.abs(r.want - r.got) > 1 || Math.abs(r.slideScale - r.scale) > 0.01 || r.got > r.box);
  console.log(name, result.length, "figures; mismatches:", JSON.stringify(bad), "errors:", errors.length);
  await browser.close();
}
