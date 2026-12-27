// Prototype: the words and the pictures' alt text that a built deck shows at each click, and what each click changes.
import { writeFile } from "node:fs/promises";
import { DECK_VIEWPORT, openDeck, ORIGIN, withBrowser } from "../../../../tools/browser.ts";
const [deck = "", out = ""] = process.argv.slice(2);
const TABS = 6;
interface Seen { readonly words: string[]; readonly pictures: string[] }
function seen(): Seen {
  const visible = (element: Element) => element.checkVisibility({ opacityProperty: true, visibilityProperty: true });
  const groups = new Map<Element, string[]>();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const parent = node.parentElement;
    if (!parent || !node.textContent?.trim() || parent.closest("script,style,noscript,.sr-only,nav") || !visible(parent)) continue;
    const box = parent.getBoundingClientRect();
    if (box.width === 0 || box.right < 0 || box.bottom < 0 || box.left > innerWidth || box.top > innerHeight) continue;
    let block: Element = parent;
    while (block.parentElement && getComputedStyle(block).display.startsWith("inline")) block = block.parentElement;
    groups.set(block, [...(groups.get(block) ?? []), node.textContent]);
  }
  const words = [...groups.values()].map((texts) => texts.join(" ").replace(/\s+/g, " ").trim());
  const pictures = [...document.querySelectorAll("img[alt],[role=img][aria-label],video[aria-label]")].filter(visible).map((element) => element.getAttribute("alt") || element.getAttribute("aria-label") || "").filter((alt) => alt !== "");
  return { words, pictures };
}
const start = performance.now();
const result = await withBrowser("chromium", async (browser) => {
  const { page } = await openDeck(browser, deck, { viewport: DECK_VIEWPORT });
  await page.goto(`${ORIGIN}/1`);
  await page.waitForFunction(() => typeof window.slideNavigation === "function");
  const last = await page.evaluate(() => window.slideNavigation?.().lastSlide ?? 0);
  const tabs = [page, ...(await Promise.all(Array.from({ length: TABS - 1 }, async () => page.context().newPage())))];
  const slides: { no: number; clicks: Seen[] }[] = [];
  let next = 1;
  await Promise.all(tabs.map(async (tab) => {
    await tab.goto(`${ORIGIN}/1?print=clicks&clicks=0`); await tab.waitForSelector('.slidev-layout');
    for (;;) {
      const no = next++;
      if (no > last) return;
      const clicks: Seen[] = [];
      for (let click = 0, total = 0; click <= total; click++) {
        await tab.evaluate(async ([n, c]) => { const root = document.querySelector("#app") as unknown as { __vue_app__: { config: { globalProperties: { $router: { replace: (to: unknown) => Promise<unknown> } } } } }; await root.__vue_app__.config.globalProperties.$router.replace({ path: `/${String(n)}`, query: { print: "clicks", clicks: String(c) } }); }, [no, click] as const);
        await tab.waitForSelector(`[data-slidev-no="${String(no)}"] .slidev-layout`, { state: "visible" });
        await tab.waitForTimeout(120);
        clicks.push(await tab.evaluate(seen));
        total = await tab.evaluate(() => window.slideNavigation?.().clicksTotal ?? 0);
      }
      slides[no - 1] = { no, clicks };
    }
  }));
  return slides;
});
await writeFile(out, JSON.stringify(result, null, 1));
console.log("slides", result.length, "positions", result.flatMap(({ clicks }) => clicks).length, "in", Math.round((performance.now() - start) / 1000), "s");
