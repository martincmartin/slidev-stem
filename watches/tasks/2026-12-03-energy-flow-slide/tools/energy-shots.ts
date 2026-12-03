import { deckSlides } from "/Users/martin/Develop/slidev/stem/work1/watches/watch/deck.ts";
import { withBrowser, openDeck, showSlide, ORIGIN, DECK_VIEWPORT, describeProblem, isEngine } from "/Users/martin/Develop/slidev/stem/work1/tools/browser.ts";
const engine = process.argv[2] ?? "chromium";
if (!isEngine(engine)) throw new Error(engine);
const out = process.argv[3] ?? ".";
const slides = (await deckSlides()).filter((s) => s.frontmatter["hide"] !== true);
const number = slides.findIndex((s) => s.title === "Energy Through the Escapement") + 1;
console.log("slide", number);
await withBrowser(engine, async (browser) => {
  const { page, problems } = await openDeck(browser, "/private/tmp/claude-501/s/741695215012/scratchpad/deck", { viewport: DECK_VIEWPORT });
  await showSlide(page, ORIGIN, `/${String(number - 1)}`);
  await page.waitForTimeout(3000);
  await page.keyboard.press("ArrowRight");
  await page.waitForTimeout(4000);
  await page.screenshot({ path: `${out}/${engine}-0.png` });
  for (let click = 1; click <= 5; click++) {
    await page.keyboard.press("ArrowRight");
    await page.waitForTimeout(click === 5 ? 1500 : 5000);
    await page.screenshot({ path: `${out}/${engine}-${String(click)}.png` });
  }
  await page.waitForTimeout(2500);
  await page.screenshot({ path: `${out}/${engine}-5b.png` });
  console.log(page.url());
  for (const p of problems()) console.log(describeProblem(p));
});
