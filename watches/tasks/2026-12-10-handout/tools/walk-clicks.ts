import { withBrowser, openDeck, ORIGIN } from "/Users/martin/Develop/slidev/stem/work2/watches/art/browser.ts";
const deck = process.argv[2]!;
const t0 = performance.now();
await withBrowser("chromium", async (browser) => {
  const { page, problems } = await openDeck(browser, deck, { viewport: { width: 980, height: 552 } });
  await page.goto(`${ORIGIN}/2`);
  await page.waitForSelector(`[data-slidev-no="2"]`, { state: "visible" });
  const seen: string[] = [];
  for (let k = 0; k < 400; k++) {
    const before = page.url();
    await page.keyboard.press("ArrowRight");
    try { await page.waitForURL((u) => u.href !== before, { timeout: 3000 }); } catch { seen.push("END"); break; }
    const u = new URL(page.url()); seen.push(u.pathname.slice(1) + ":" + (u.searchParams.get("clicks") ?? "0"));
  }
  console.log(seen.join(" "));
  console.log(problems(), ((performance.now() - t0) / 1000).toFixed(1), "s");
});
