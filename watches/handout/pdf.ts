// The handout of the talk, or of one part of it, as a PDF: a page for each
// click of each of its slides, the slide on the left and its handout text so
// far on the right (../docs/handout.md).
//
//     pnpm handout                               # writes handout.pdf
//     pnpm handout --part 3                      # writes handout-part-3.pdf
//     pnpm handout --part 3 --out somewhere.pdf
//
// It builds the deck with no private files (`VITE_PUBLIC_BUILD=1`; the
// handout is given away), walks the live deck with the right arrow to find
// each slide's clicks, prints each page in Chromium (page.ts) and joins the
// pages with pdf-lib, as Slidev's export does, with one copy of each shared
// stream (dedupe.ts). It fails if a slide's handout
// text has a part after the slide's last click, or a page's column
// overflows. Every outside request fails it, as in the art checks.

import { execFileSync } from "node:child_process";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { PDFDocument } from "pdf-lib";
import type { Page } from "playwright-chromium";
import { loadDeck } from "../addons/article/talk.ts";
import {
  ORIGIN,
  openDeck,
  slideSelector,
  slideSettled,
  withBrowser,
} from "../art/browser.ts";
import { shownSlides } from "../watch/article-text.ts";
import { TALK, deckSlides } from "../watch/deck.ts";
import {
  PAGE,
  PDF_SCALE,
  PRINTED,
  deckHead,
  pageHtml,
  printedSlidePath,
} from "./page.ts";
import type { DeckHead } from "./page.ts";
import { dedupeStreams } from "./dedupe.ts";
import { columnAt, handoutSlides, numbered } from "./text.ts";
import type { HandoutSlide } from "./text.ts";

const USAGE = "usage: pnpm handout [--part N] [--out FILE]";
/** The address of the page that this tool writes for each click. */
const PAGE_URL = `${ORIGIN}/__handout__.html`;
/** ms: the longest wait for a step of the walk. A step that changes no
 *  address is the end of the deck. */
const STEP_MS = 3000;
/** Device pixels for each CSS px: the watch's still is an image, and a
 *  monitor shows the slide at about 1.4 times its canvas size (PLAN.md). */
const DEVICE_SCALE = 2;
/** Slidev's options that change the canvas, which page.ts takes as
 *  Slidev's defaults. */
const CANVAS_KEYS = ["canvasWidth", "aspectRatio"];

/** Build the talk's deck into `out`, with no private files. Its output goes
 *  to stderr. */
function buildPublic(out: string): void {
  execFileSync("pnpm", ["exec", "slidev", "build", "--out", out], {
    cwd: TALK,
    env: { ...process.env, VITE_PUBLIC_BUILD: "1" },
    stdio: ["ignore", 2, 2],
  });
}

/** The clicks of each slide from `first` through `last`: the last click of
 *  each, by slide number. Walks the live deck with the right arrow, as a
 *  viewer steps it. */
async function lastClicks(
  page: Page,
  first: number,
  last: number,
): Promise<Map<number, number>> {
  await page.goto(`${ORIGIN}/${String(first)}`);
  await page.waitForSelector(slideSelector(first), { state: "visible" });
  const clicks = new Map([[first, 0]]);
  for (;;) {
    const before = page.url();
    await page.keyboard.press("ArrowRight");
    const stepped = await page
      .waitForURL((url) => url.href !== before, { timeout: STEP_MS })
      .then(() => true)
      .catch(() => false);
    if (!stepped) return clicks; // the end of the deck
    const address = new URL(page.url());
    const slide = Number(address.pathname.slice(1));
    if (slide > last) return clicks;
    const click = Number(address.searchParams.get("clicks") ?? 0);
    clicks.set(slide, Math.max(click, clicks.get(slide) ?? 0));
  }
}

/** The PDF of the page of `slide` at `click`: one page. */
async function printPage(
  page: Page,
  head: DeckHead,
  slide: HandoutSlide,
  click: number,
): Promise<Uint8Array> {
  const html = pageHtml(
    head,
    printedSlidePath(slide.no, click),
    columnAt(slide.parts, click),
  );
  await page.route(PAGE_URL, (route) =>
    route.fulfill({ contentType: "text/html", body: html }),
  );
  try {
    await page.goto(PAGE_URL);
  } finally {
    await page.unroute(PAGE_URL);
  }
  const frame = await (await page.waitForSelector("iframe")).contentFrame();
  if (frame === null) throw new Error("the slide's iframe has no frame");
  await slideSettled(frame, slide.no);
  await frame.evaluate(() => document.fonts.ready);
  await page.evaluate(() => document.fonts.ready);
  const overflow = await page.evaluate(() => {
    const column = document.querySelector(".handout-column");
    return column === null ? 0 : column.scrollHeight - column.clientHeight;
  });
  if (overflow > 0) {
    throw new Error(
      `slide ${String(slide.no)} (${slide.title}), click ${String(click)}: the handout text is ${String(overflow)} px too tall for its column`,
    );
  }
  return page.pdf({
    ...PRINTED,
    scale: PDF_SCALE,
    margin: { top: 0, right: 0, bottom: 0, left: 0 },
    printBackground: true,
    pageRanges: "1",
  });
}

/** One PDF of `pages`, each one page, in order, with `title`, and one copy
 *  of each stream that they share. */
async function joined(
  pages: readonly Uint8Array[],
  title: string,
): Promise<Uint8Array> {
  const pdf = await PDFDocument.create();
  for (const bytes of pages) {
    const source = await PDFDocument.load(bytes);
    for (const copied of await pdf.copyPages(source, source.getPageIndices())) {
      pdf.addPage(copied);
    }
  }
  dedupeStreams(pdf);
  pdf.setTitle(title);
  return pdf.save();
}

/** The handout of the talk, for `part` `null`, or of part `part`, as a
 *  PDF. */
async function handout(part: number | null): Promise<Uint8Array> {
  const deck = await loadDeck(TALK);
  const canvasKeys = CANVAS_KEYS.filter((key) => key in deck.headmatter);
  if (canvasKeys.length > 0) {
    throw new Error(
      `the headmatter sets ${canvasKeys.join(", ")}: handout/page.ts takes Slidev's default canvas`,
    );
  }
  const shown = numbered(shownSlides(await deckSlides()));
  const slides = handoutSlides(shown, part);
  const [first] = slides;
  const last = slides.at(-1);
  if (first === undefined || last === undefined) {
    throw new Error(
      `${part === null ? "the talk" : `part ${String(part)}`} has no slide for the handout`,
    );
  }
  const built = await mkdtemp(join(tmpdir(), "handout-"));
  try {
    buildPublic(built);
    const head = deckHead(await readFile(join(built, "index.html"), "utf8"));
    return await withBrowser("chromium", async (browser) => {
      const served = await openDeck(browser, built, {
        viewport: {
          width: Math.ceil(PAGE.width),
          height: Math.ceil(PAGE.height),
        },
        deviceScaleFactor: DEVICE_SCALE,
      });
      const { page } = served;
      await page.emulateMedia({ media: "screen" });
      const clicks = await lastClicks(page, first.no, last.no);
      const pages: Uint8Array[] = [];
      for (const slide of slides) {
        const lastClick = clicks.get(slide.no) ?? 0;
        const late = slide.parts.find((each) => each.clicks > lastClick);
        if (late !== undefined) {
          throw new Error(
            `slide ${String(slide.no)} (${slide.title}): its handout text has a part at click ${String(late.clicks)}, after its last click, ${String(lastClick)}`,
          );
        }
        for (let click = 0; click <= lastClick; click++) {
          pages.push(await printPage(page, head, slide, click));
        }
      }
      const problems = served.problems();
      if (problems.length > 0) throw new Error(problems.join("\n"));
      const title = deck.headmatter["title"];
      const talk = typeof title === "string" ? title : first.title;
      // a part's title is its first slide's: its section's
      return joined(pages, part === null ? talk : `${talk}: ${first.title}`);
    });
  } finally {
    await rm(built, { recursive: true, force: true });
  }
}

if (import.meta.main) {
  const { values, positionals } = parseArgs({
    options: { part: { type: "string" }, out: { type: "string" } },
    allowPositionals: true,
  });
  const part = values.part === undefined ? null : Number(values.part);
  if (
    positionals.length > 0 ||
    (part !== null && (!Number.isInteger(part) || part < 1))
  ) {
    console.error(USAGE);
    process.exit(2);
  }
  const out =
    values.out ??
    (part === null ? "handout.pdf" : `handout-part-${String(part)}.pdf`);
  await writeFile(out, await handout(part));
  const what = part === null ? "the talk" : `part ${String(part)}`;
  console.log(`${out}: the handout of ${what}`);
}
