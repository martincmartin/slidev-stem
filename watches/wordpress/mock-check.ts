// The mock post (mock-post.ts) in each engine: the page's errors and
// console, what the deck put in the page, and screenshots of the post's top
// and of some figures, scrolled into view.
//
//   node wordpress/mock-check.ts URL OUT_DIR [ENGINE...]
//
// Serve the mock page and the embed build first, on two origins
// (docs/article.md, "Check a post before it goes live").
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { ENGINES, isEngine, withBrowser } from "../art/browser.ts";

const { positionals } = parseArgs({ allowPositionals: true });
const [url, out, ...engines] = positionals;
if (!url || !out || !engines.every(isEngine)) {
  console.error("usage: node wordpress/mock-check.ts URL OUT_DIR [ENGINE...]");
  process.exit(2);
}
const chosen =
  engines.length > 0
    ? engines.filter(isEngine)
    : Object.keys(ENGINES).filter(isEngine);

for (const engine of chosen) {
  const dir = join(out, engine);
  await mkdir(dir, { recursive: true });
  await withBrowser(engine, async (browser) => {
    const page = await browser.newPage({
      viewport: { width: 1400, height: 900 },
    });
    const log: string[] = [];
    page.on("pageerror", (error) => log.push(`pageerror: ${error.message}`));
    page.on("console", (message) =>
      log.push(`${message.type()}: ${message.text()}`),
    );
    page.on("requestfailed", (request) =>
      log.push(
        `requestfailed: ${request.url()} ${request.failure()?.errorText ?? ""}`,
      ),
    );
    const started = Date.now();
    await page.goto(url, { waitUntil: "load" });
    await page
      .waitForFunction(
        () => document.querySelector(".article-host-figure canvas") !== null,
        null,
        {
          timeout: 60_000,
        },
      )
      .catch(() => log.push("no live figure after 60 s"));
    log.push(`first live figure after ${String(Date.now() - started)} ms`);
    const facts = await page.evaluate(() => ({
      title: document.title,
      htmlClass: document.documentElement.className,
      boxes: document.querySelectorAll("[data-article-figure]").length,
      live: document.querySelectorAll(".article-host-figure").length,
      stillsHidden: [
        ...document.querySelectorAll<HTMLElement>(
          "[data-article-figure] > img",
        ),
      ].filter((img) => img.hidden).length,
      bodyFont: getComputedStyle(document.body).fontFamily,
      bodyHeight: getComputedStyle(document.body).height,
      canvases: document.querySelectorAll("canvas").length,
      pauseAll:
        document
          .querySelector("[data-article-pause-all] button")
          ?.textContent.trim() ?? null,
    }));
    log.push(JSON.stringify(facts, null, 1));
    await page.screenshot({ path: join(dir, "top.png") });
    const ids = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>("[data-article-figure]")].map(
        (box) => box.dataset["articleFigure"] ?? "",
      ),
    );
    for (const id of [ids[0], ids[3], ids[10], ids[20]]) {
      if (!id) continue;
      const box = page.locator(`[data-article-figure="${id}"]`);
      await box.scrollIntoViewIfNeeded();
      await page.waitForTimeout(2500);
      await box.screenshot({ path: join(dir, `${id}.png`) });
    }
    // a drag turns the first figure of the watch
    const first = page.locator(
      `[data-article-figure="${ids[0] ?? ""}"] .article-figure-view`,
    );
    await first.scrollIntoViewIfNeeded();
    const area = await first.boundingBox();
    if (area) {
      const x = area.x + area.width / 2;
      const y = area.y + area.height / 2;
      await page.mouse.move(x, y);
      await page.mouse.down();
      for (let step = 1; step <= 10; step++)
        await page.mouse.move(x + step * 25, y + step * 5);
      await page.mouse.up();
      await page.waitForTimeout(800);
      log.push(
        `turned after a drag: ${String(await page.locator(".article-figure-turned").count())} figure(s)`,
      );
      await first.screenshot({ path: join(dir, "turned.png") });
    }
    const pause = page.locator("[data-article-pause-all] button");
    if ((await pause.count()) === 1) {
      await pause.click();
      log.push(`after a press: ${String(await pause.textContent())}`);
      await page.screenshot({ path: join(dir, "after-pause.png") });
    }
    await writeFile(join(dir, "log.txt"), `${log.join("\n")}\n`);
    console.log(`${engine}:\n${log.slice(0, 40).join("\n")}\n`);
  });
}
