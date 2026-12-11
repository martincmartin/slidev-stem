import { firefox } from "/Users/martin/Develop/slidev/stem/work2/node_modules/playwright-firefox/index.mjs";
const browser = await firefox.launch();
const page = await (await browser.newContext({ viewport: { width: 1400, height: 900 } })).newPage();
await page.goto(process.argv[2], { waitUntil: "load" });
await page.waitForTimeout(12000);
await page.setViewportSize({ width: 720, height: 960 });
await page.emulateMedia({ media: "print" });
await page.waitForTimeout(500);
console.log(await page.evaluate(() => {
  const docBottom = document.documentElement.scrollHeight;
  // the last text on the page
  let lastText = 0;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (!node.textContent.trim()) continue;
    const range = document.createRange(); range.selectNodeContents(node);
    for (const rect of range.getClientRects()) if (rect.height > 0) lastText = Math.max(lastText, rect.bottom + scrollY);
  }
  const out = [`document ${docBottom}px, last text ${Math.round(lastText)}px, room after ${Math.round(docBottom - lastText)}px`];
  const name = (element) => `${element.tagName.toLowerCase()}${element.id ? "#" + element.id : ""}.${[...element.classList].slice(0, 3).join(".")}`;
  for (const element of document.querySelectorAll("body *")) {
    const rect = element.getBoundingClientRect();
    const style = getComputedStyle(element);
    if (rect.bottom + scrollY > lastText + 2 && (rect.height > 0 || style.position !== "static"))
      out.push(`${name(element)} top ${Math.round(rect.top + scrollY)} bottom ${Math.round(rect.bottom + scrollY)} pos ${style.position} display ${style.display} mb ${style.marginBottom} pb ${style.paddingBottom}`);
  }
  for (const element of [document.documentElement, document.body, document.querySelector(".wp-site-blocks"), document.querySelector("main")]) {
    const style = getComputedStyle(element);
    out.push(`${name(element)}: margin-bottom ${style.marginBottom}, padding-bottom ${style.paddingBottom}, border-bottom ${style.borderBottomWidth}, height ${style.height}, min-height ${style.minHeight}`);
  }
  return out.slice(0, 40).join("\n");
}));
await browser.close();
