import { readFile } from "node:fs/promises";
import { withBrowser, openDeck, ORIGIN, slideSettled } from "/Users/martin/Develop/slidev/stem/work2/watches/art/browser.ts";
import { deckHead, pageHtml, printedSlidePath } from "/Users/martin/Develop/slidev/stem/work2/watches/handout/page.ts";
const deck = process.argv[2]!;
const head = deckHead(await readFile(deck + "/index.html", "utf8"));
await withBrowser("chromium", async (browser) => {
  const { page } = await openDeck(browser, deck, { viewport: { width: 1470, height: 552 } });
  for (const [w, h] of [[980, 552], [1960, 1104]] as const) {
    const extra = `.handout-page .handout-slide{width:${w}px;height:${h}px;transform-origin:0 0;transform:scale(${980 / w});margin-right:${980 - w}px;margin-bottom:${552 - h}px}`;
    const html = pageHtml(head, printedSlidePath(11, 0), { earlier: [], newest: [] }).replace("</style>", extra + "</style>");
    await page.route(`${ORIGIN}/x.html`, (r) => r.fulfill({ contentType: "text/html", body: html }));
    await page.goto(`${ORIGIN}/x.html`);
    await page.unroute(`${ORIGIN}/x.html`);
    const frame = (await (await page.waitForSelector("iframe")).contentFrame())!;
    await slideSettled(frame, 11);
    console.log(w, h, await frame.evaluate(() => { const r = document.querySelector("#slide-content")!.getBoundingClientRect(); return [r.x, r.y, r.width, r.height, innerWidth, innerHeight]; }));
  }
});
