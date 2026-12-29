// usage: node live.ts ENGINE ORIGIN PATH OUTDIR
import { join } from "node:path";
import { withBrowser } from "../../../art/browser.ts";
const [engine, origin, path, shots] = process.argv.slice(2) as [any, string, string, string];
const problems = new Set<string>(); const notes: string[] = [];
await withBrowser(engine, async (browser) => {
  const context = await browser.newContext({ viewport: { width: 1280, height: 1000 } });
  await context.addInitScript(() => { Reflect.deleteProperty(Navigator.prototype, "wakeLock"); });
  const page = await context.newPage();
  page.on("pageerror", (e) => problems.add("error: " + e.message.slice(0, 200)));
  page.on("console", (m) => { if (m.type() === "error") problems.add("console: " + m.text().slice(0, 200)); });
  page.on("response", (r) => { if (r.status() >= 400) problems.add(`${r.status()} ${r.url()}`); });
  page.on("request", (r) => { const u = new URL(r.url()); if (/^http/.test(u.protocol) && (u.origin !== origin || !u.pathname.startsWith(path))) problems.add("other address: " + r.url()); });
  const start = Date.now(); await page.goto(origin + path);
  const line = page.locator(".handout-view-line"); await line.filter({ hasText: /Slide 1 \// }).waitFor({ timeout: 30000 });
  notes.push(`first slide after ${Date.now() - start} ms`);
  const deck = () => page.frames().find((f) => f.url().includes("embedded"))!;
  const settled = () => deck().waitForFunction(() => { const s = document.querySelector<HTMLElement>(".slidev-page-active"); return s !== null && getComputedStyle(s).opacity === "1" && !/enter|leave/.test(s.className) && [...s.querySelectorAll("img")].every((i) => i.complete && i.naturalWidth > 0); }, undefined, { timeout: 20000 });
  for (const [name, title, clicks] of [["field", "Field Watch", 0], ["dress", "Dress Watch", 0], ["brands", "Small Brands", 0], ["questions", "Questions", 0]] as const) {
    await page.keyboard.press("o"); await page.keyboard.type(title); await page.keyboard.press("Enter");
    await page.waitForTimeout(500); await settled();
    if (name === "field" || name === "dress") {
      const clip = () => deck().evaluate(() => [...document.querySelectorAll<HTMLVideoElement>(".slidev-page-active video")].map((v) => ({ at: v.currentTime, ready: v.readyState, paused: v.paused })));
      const first = await clip(); await page.waitForTimeout(900); const then = await clip();
      notes.push(`${name} clip: ready ${then[0]?.ready}, plays ${then[0] !== undefined && first[0] !== undefined && then[0].at !== first[0].at}`);
    }
    if (name === "questions") { await page.waitForTimeout(1200); notes.push("song lines on the slide: " + await deck().evaluate(() => document.querySelectorAll(".slidev-page-active .song-lines > div > div").length)); }
    await page.screenshot({ path: join(shots, `${engine}-${name}.png`) });
  }
  await context.close();
  if (engine === "webkit") {
    for (const [name, viewport] of [["portrait", { width: 390, height: 750 }], ["landscape", { width: 750, height: 342 }]] as const) {
      const phone = await (await browser.newContext({ viewport, deviceScaleFactor: 2, isMobile: true, hasTouch: true })).newPage();
      await phone.goto(`${origin}${path}#/handout/34`); await phone.locator(".handout-view-line").filter({ hasText: /Slide 34/ }).waitFor({ timeout: 30000 }); await phone.waitForTimeout(2500);
      await phone.screenshot({ path: join(shots, `phone-${name}.png`) });
    }
  }
});
console.log(engine, "|", notes.join(" | "), "| problems:", [...problems].slice(0, 10));
