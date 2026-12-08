// What an iframe of a figure shows before the deck's code runs: the static
// page at `?figure=<id>`, with every script of the deck blocked, so that the
// live page never takes its place. It should show the figure's still alone,
// as wide as the window.
//
//   node tasks/2026-12-08-wordpress-article/tools/still-check.ts OUT_DIR
//
// DECK (an environment variable) is the deck's address: the local preview
// server (`tools/pages_preview.py watches --article`) by default.
import { mkdir } from "node:fs/promises";
import { join } from "node:path";
import { ENGINES } from "../../../art/browser.ts";

const DECK =
  process.env["DECK"] ?? "http://127.0.0.1:8400/slidev-stem/watches/";
const FIGURES = [
  "when-watches-meant-life-or-death-0",
  "hunt-for-juan-fernandez-island-1741-1",
  "longitude-from-time-0",
];

const [out] = process.argv.slice(2);
if (!out) {
  console.error("usage: still-check.ts OUT_DIR");
  process.exit(2);
}
await mkdir(out, { recursive: true });
const browser = await ENGINES.chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 700, height: 900 } });
  // the deck's own code; the page's inline script still runs
  await page.route(/\/assets\/.*\.js$/, (route) => route.abort());
  for (const id of FIGURES) {
    await page.goto(`${DECK}article/2/?figure=${id}`);
    // the stills load lazily: wait for this one, drawn
    await page.waitForFunction((figure) => {
      const still = document.querySelector<HTMLImageElement>(
        `#${CSS.escape(figure)} img`,
      );
      return still !== null && still.complete && still.naturalWidth > 0;
    }, id);
    await page.evaluate(() => new Promise(requestAnimationFrame));
    const shown = await page.evaluate(() =>
      [...document.querySelectorAll(".article-column > *")]
        .filter((element) => getComputedStyle(element).display !== "none")
        .map((element) => `${element.tagName.toLowerCase()}#${element.id}`),
    );
    const height = await page.evaluate(
      () => document.documentElement.scrollHeight,
    );
    console.log(id, "| shown:", shown.join(", "), "| page height:", height);
    await page.screenshot({ path: join(out, `${id}.png`) });
  }
} finally {
  await browser.close();
}
