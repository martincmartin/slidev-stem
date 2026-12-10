import { writeFile } from "node:fs/promises";
import { withBrowser, openDeck, ORIGIN } from "/Users/martin/Develop/slidev/stem/work2/watches/art/browser.ts";
import { deckSlides } from "/Users/martin/Develop/slidev/stem/work2/watches/watch/deck.ts";
import { shownSlides } from "/Users/martin/Develop/slidev/stem/work2/watches/watch/article-text.ts";
const deck = process.argv[2]!;
const shown = shownSlides(await deckSlides());
shown.forEach((s, i) => { if (s.frontmatter["layout"] === "section" || i > shown.length - 8) console.log(i + 1, s.title, s.frontmatter["layout"]); });
await withBrowser("chromium", async (browser) => {
  const served = await openDeck(browser, deck, { viewport: { width: 980, height: 552 } });
  const { page } = served;
  // count clicks in print mode by ArrowRight
  for (const no of [3, 4]) {
    await page.goto(`${ORIGIN}/${no}?print=clicks`);
    await page.waitForSelector(`[data-slidev-no="${no}"]`);
    const urls = [page.url()];
    for (let k = 0; k < 30; k++) {
      await page.keyboard.press("ArrowRight", { delay: 100 });
      await page.waitForTimeout(200);
      urls.push(page.url());
      if (!page.url().includes(`/${no}?`)) break;
    }
    console.log(no, urls.map((u) => new URL(u).pathname + new URL(u).search).join(" | "));
  }
  // composed page with an iframe
  await page.route(`${ORIGIN}/__handout.html`, (route) => route.fulfill({ contentType: "text/html", body: `<!doctype html><html><head><style>
  @page { size: 1470px 551.25px; margin: 0 }
  html,body{margin:0} body{width:1470px;height:551.25px;display:flex;overflow:hidden}
  iframe{border:0;width:980px;height:551.25px;flex:none}
  .col{flex:1;padding:24px;font:16px sans-serif;background:#faf7f0}
  </style></head><body><iframe src="/4?print=clicks&clicks=1"></iframe><div class="col"><ul><li>First bullet</li><li>Second <em>bullet</em></li></ul></div></body></html>` }));
  await page.setViewportSize({ width: 1470, height: 552 });
  await page.goto(`${ORIGIN}/__handout.html`);
  const frame = page.frames()[1]!;
  await frame.waitForSelector(`[data-slidev-no="4"]`, { state: "visible" });
  await page.waitForTimeout(3000);
  await page.emulateMedia({ media: "screen" });
  const pdf = await page.pdf({ width: "1470px", height: "551.25px", printBackground: true, margin: { top: 0, left: 0, right: 0, bottom: 0 } });
  await writeFile("/private/tmp/claude-501/s/206344147408/scratchpad/proto/p.pdf", pdf);
  await page.screenshot({ path: "/private/tmp/claude-501/s/206344147408/scratchpad/proto/p.png" });
  console.log(served.problems());
});
