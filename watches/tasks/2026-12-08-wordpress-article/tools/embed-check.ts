// The figure-only view in an iframe, in each engine: a parent page (on
// another origin) embeds figures from the local preview server
// (`tools/pages_preview.py watches`), records the height messages, and
// takes a screenshot of each iframe.
//
//   node tasks/2026-12-08-wordpress-article/tools/embed-check.ts OUT_DIR [ENGINE...]
import { createServer } from "node:http";
import { mkdir } from "node:fs/promises";
import { join } from "node:path";
import { ENGINES, isEngine } from "../../../art/browser.ts";

const DECK = process.env["DECK"] ?? "http://127.0.0.1:8400/slidev-stem/watches/";
const FIGURES = [
  "when-watches-meant-life-or-death-0",
  "hunt-for-juan-fernandez-island-1741-1",
  "longitude-from-time-0",
];
const PARENT_PORT = 8401;

function parentPage(): string {
  const frames = FIGURES.map(
    (id) =>
      `<p>Text before ${id}.</p><iframe data-id="${id}" src="${DECK}article/2/?figure=${id}" style="display:block;width:100%;height:150px;border:0"></iframe>`,
  ).join("\n");
  return `<!DOCTYPE html><meta charset="utf-8"><body style="max-width:700px;margin:0 auto;font:18px Georgia">
${frames}
<script>
window.heights = [];
addEventListener("message", (event) => {
  const data = event.data;
  if (!data || data.kind !== "article-figure-height") return;
  for (const frame of document.querySelectorAll("iframe")) {
    if (frame.contentWindow !== event.source) continue;
    frame.style.height = data.height + "px";
    window.heights.push([frame.dataset.id, event.origin, data.figure, data.height]);
  }
});
</script>`;
}

declare global {
  interface Window {
    heights: [string, string, string, number][];
  }
}

const [out, ...engineNames] = process.argv.slice(2);
if (!out) {
  console.error("usage: embed-check.ts OUT_DIR [ENGINE...]");
  process.exit(2);
}
await mkdir(out, { recursive: true });
const server = createServer((_request, response) => {
  response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  response.end(parentPage());
});
await new Promise<void>((resolve) => server.listen(PARENT_PORT, "localhost", resolve));
try {
  const names = engineNames.length > 0 ? engineNames : Object.keys(ENGINES);
  for (const name of names) {
    if (!isEngine(name)) throw new Error(`no engine ${name}`);
    const browser = await ENGINES[name].launch();
    try {
      const page = await browser.newPage({ viewport: { width: 760, height: 900 } });
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));
      // localhost and 127.0.0.1 are different origins: the iframes are cross-origin
      await page.goto(`http://localhost:${String(PARENT_PORT)}/`);
      for (const id of FIGURES) {
        const frame = page.locator(`iframe[data-id="${id}"]`);
        await frame.scrollIntoViewIfNeeded();
        await page.waitForFunction((want) => window.heights.some(([each]) => each === want), id, { timeout: 60_000 });
        await page.waitForTimeout(3000);
        await frame.screenshot({ path: join(out, `${name}-${id}.png`) });
      }
      const heights = await page.evaluate(() => window.heights);
      const last = new Map(heights.map(([id, origin, figure, height]) => [id, { origin, figure, height }]));
      console.log(name, JSON.stringify([...last]), errors.length > 0 ? `errors: ${errors.join(" | ")}` : "no page errors");
    } finally {
      await browser.close();
    }
  }
} finally {
  server.close();
}
