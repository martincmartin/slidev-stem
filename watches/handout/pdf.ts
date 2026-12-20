// The handout of the talk, or of one part of it, as a PDF: a page for each
// click of each of its slides, the slide on top and its handout text so far
// under it; or a page for each run of clicks that only add to the
// slide (`handoutPages`, ../docs/handout.md).
//
//     pnpm handout                               # writes handout.pdf
//     pnpm handout --part 3                      # writes handout-part-3.pdf
//     pnpm handout --part 3 --out somewhere.pdf
//     pnpm handout --check                       # checks, writes nothing
//
// It builds the deck with the private photos, and no song lines or titles
// (`VITE_HANDOUT_BUILD=1`: its pages do not move), and fails with no private
// photos. It walks the live deck with the right arrow to find
// each slide's clicks, checks that each page's column fits, prints the pages
// in Chromium (page.ts), several at once, and joins them with pdf-lib, as
// Slidev's export does, with one copy of each shared stream (dedupe.ts). It
// fails if a slide's handout text has a part after the slide's last click, or
// a page's column overflows: it names each such page before it prints any.
// `--check` stops there, and needs no private photos: they change neither a
// slide's clicks nor a column. Every outside request fails it, as in the art
// checks.

import { execFileSync } from "node:child_process";
import { mkdtemp, readFile, rm, stat, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { PDFDocument } from "pdf-lib";
import type { Frame, Page } from "playwright-chromium";
import { loadDeck } from "../addons/article/talk.ts";
import {
  ORIGIN,
  openDeck,
  paint,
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
  columnOverflows,
  columnsHtml,
  deckHead,
  pageHtml,
  printedSlidePath,
} from "./page.ts";
import type { DeckHead } from "./page.ts";
import { dedupeStreams } from "./dedupe.ts";
import {
  MERGED_CLASS,
  columnAt,
  handoutInput,
  handoutSlides,
  lateParts,
  mergedPage,
  numbered,
  pageClicks,
  pagesEndAt,
  talkColumns,
} from "./text.ts";
import type { HandoutSlide } from "./text.ts";

const USAGE = "usage: pnpm handout [--part N] [--out FILE | --check]";
/** The address of the page that this tool writes for each click. */
const PAGE_URL = `${ORIGIN}/__handout__.html`;
/** ms: the longest wait for a step of the walk. A step that changes no
 *  address is the end of the deck. */
const STEP_MS = 3000;
/** How many pages print at once, each in a tab of its own: each loads the
 *  deck in its iframe, which takes most of a page's time. */
const PRINTERS = 6;
/** Device pixels for each CSS px: the watch's still is an image, and a
 *  monitor shows the slide at about 1.4 times its canvas size (PLAN.md). */
const DEVICE_SCALE = 2;
/** Slidev's options that change the canvas, which page.ts takes as
 *  Slidev's defaults. */
const CANVAS_KEYS = ["canvasWidth", "aspectRatio"];

/** The private photos' folder, beside the checkout, as
 *  components/PhotoSides.vue finds it (../../docs/talks.md, "Private
 *  files"). */
const MEDIA = join(TALK, "..", "..", "stem-private", "watches", "media");

/** Throws if the private photos are not there: without them, the build
 *  shows each photo's name, with no error. */
async function checkMedia(): Promise<void> {
  const found = await stat(MEDIA).catch(() => undefined);
  if (found?.isDirectory() !== true) {
    throw new Error(
      `no private photos at ${MEDIA}: the handout shows them (clone stem-private beside the checkout: ../docs/talks.md, "Private files")`,
    );
  }
}

/** Build the talk's deck into `out`, for the handout: with the private
 *  photos, and no song lines or titles. Its output goes to stderr. */
function buildHandout(out: string): void {
  execFileSync("pnpm", ["exec", "slidev", "build", "--out", out], {
    cwd: TALK,
    env: { ...process.env, VITE_HANDOUT_BUILD: "1" },
    stdio: ["ignore", 2, 2],
  });
}

/** Wait until `slide`'s content is in the page. Slidev loads a slide's code
 *  apart from the deck's, and counts its clicks as it draws it: until then,
 *  the slide has none, and the right arrow goes to the next slide. */
async function slideMounted(page: Page, slide: number): Promise<void> {
  await page.waitForSelector(`${slideSelector(slide)} .slidev-layout`, {
    state: "attached",
  });
  await paint(page);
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
  await slideMounted(page, first);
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
    if (!clicks.has(slide)) await slideMounted(page, slide);
    const click = Number(address.searchParams.get("clicks") ?? 0);
    clicks.set(slide, Math.max(click, clicks.get(slide) ?? 0));
  }
}

/** A page of the handout: a slide at one of its clicks. */
interface PageAt {
  readonly slide: HandoutSlide;
  readonly click: number;
}

/** Show `html` in `page`, at `PAGE_URL`, so that the deck's style sheets
 *  load from the served build. */
async function showPage(page: Page, html: string): Promise<void> {
  await page.route(PAGE_URL, (route) =>
    route.fulfill({ contentType: "text/html", body: html }),
  );
  try {
    await page.goto(PAGE_URL);
  } finally {
    await page.unroute(PAGE_URL);
  }
}

/** Throws, naming each column whose text is too tall for it, by its first
 *  page. The column's layout does not depend on the slide above it, so
 *  every column that a page of `slides` shows (`slideColumns`) is laid out
 *  at once, in one document, with no slide: a long text fails in seconds. */
async function checkColumns(
  page: Page,
  head: DeckHead,
  slides: readonly HandoutSlide[],
): Promise<void> {
  const columns = talkColumns(slides);
  await showPage(
    page,
    columnsHtml(
      head,
      columns.map((each) => each.column),
    ),
  );
  await page.evaluate(() => document.fonts.ready);
  const overflows = await page.locator("body").evaluate(columnOverflows);
  const tooTall = columns.flatMap(({ slide, click }, index) => {
    const overflow = overflows[index] ?? 0;
    return overflow > 0
      ? [
          `slide ${String(slide.no)} (${slide.title}), from click ${String(click)}: the handout text is ${String(overflow)} px too tall for its column`,
        ]
      : [];
  });
  if (tooTall.length > 0) throw new Error(tooTall.join("\n"));
}

/** Dims nothing on the slide in `frame`, for a page of more than one
 *  click (`MERGED_CLASS`), and waits until its text's fades end. */
async function undim(frame: Frame): Promise<void> {
  await frame.evaluate(async (name) => {
    document.documentElement.classList.add(name);
    // getAnimations() applies the new style first, so the fades have begun
    const fades = document
      .getAnimations()
      .filter((animation) => animation instanceof CSSTransition);
    await Promise.all(
      fades.map((fade) => fade.finished.catch(() => undefined)),
    );
  }, MERGED_CLASS);
  await paint(frame);
}

/** The PDF of the page of `slide` at `click`: one page. */
async function printPage(
  page: Page,
  head: DeckHead,
  { slide, click }: PageAt,
): Promise<Uint8Array> {
  await showPage(
    page,
    pageHtml(head, printedSlidePath(slide.no, click), columnAt(slide, click)),
  );
  const frame = await (await page.waitForSelector("iframe")).contentFrame();
  if (frame === null) throw new Error("the slide's iframe has no frame");
  await slideSettled(frame, slide.no);
  if (mergedPage(slide, click)) await undim(frame);
  await frame.evaluate(() => document.fonts.ready);
  await page.evaluate(() => document.fonts.ready);
  return page.pdf({
    ...PRINTED,
    scale: PDF_SCALE,
    margin: { top: 0, right: 0, bottom: 0, left: 0 },
    printBackground: true,
    pageRanges: "1",
  });
}

/** The PDF of each of `pages`, in order, printed in `PRINTERS` tabs of
 *  `first`'s context at once: `first` and new ones, which it closes. A page
 *  error in a new tab goes to `errors`, as `first`'s go to its own list. */
async function printAll(
  first: Page,
  head: DeckHead,
  pages: readonly PageAt[],
  errors: string[],
): Promise<Uint8Array[]> {
  const context = first.context();
  const more = await Promise.all(
    Array.from({ length: PRINTERS - 1 }, () => context.newPage()),
  );
  try {
    for (const tab of more) {
      tab.on("pageerror", (error) =>
        errors.push(`page error: ${error.message}`),
      );
    }
    const tabs = [first, ...more];
    await Promise.all(tabs.map((tab) => tab.emulateMedia({ media: "screen" })));
    const printed = new Map<PageAt, Uint8Array>();
    let next = 0;
    await Promise.all(
      tabs.map(async (tab) => {
        for (
          let page = pages[next++];
          page !== undefined;
          page = pages[next++]
        ) {
          printed.set(page, await printPage(tab, head, page));
        }
      }),
    );
    return pages.map((page) => {
      const bytes = printed.get(page);
      if (bytes === undefined) throw new Error("a page was not printed");
      return bytes;
    });
  } finally {
    await Promise.all(more.map((tab) => tab.close()));
  }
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

/** The handout of the talk, or of a part, found and checked: its pages, in
 *  the served deck, ready to print. */
interface CheckedHandout {
  /** A tab of the served deck, at the page's size. */
  readonly page: Page;
  readonly head: DeckHead;
  readonly pages: readonly PageAt[];
  /** The PDF's title. */
  readonly title: string;
  /** Where a tab that `use` opens adds its page errors. */
  readonly errors: string[];
}

/** Builds the deck for the handout of the talk, for `part` `null`, or of
 *  part `part`, serves it, finds each page, and checks the handout text: no
 *  part after its slide's last click, and no column too tall. Then calls
 *  `use`, and fails on a page error or an outside request in the deck.
 *  Without `photos`, it builds the deck without checking for the private
 *  photos. */
async function withCheckedHandout<T>(
  part: number | null,
  photos: boolean,
  use: (handout: CheckedHandout) => Promise<T>,
): Promise<T> {
  const deck = await loadDeck(TALK);
  const canvasKeys = CANVAS_KEYS.filter((key) => key in deck.headmatter);
  if (canvasKeys.length > 0) {
    throw new Error(
      `the headmatter sets ${canvasKeys.join(", ")}: handout/page.ts takes Slidev's default canvas`,
    );
  }
  const shown = numbered(shownSlides(await deckSlides())).map(handoutInput);
  const slides = handoutSlides(shown, part);
  const [first] = slides;
  const last = slides.at(-1);
  if (first === undefined || last === undefined) {
    throw new Error(
      `${part === null ? "the talk" : `part ${String(part)}`} has no slide for the handout`,
    );
  }
  if (photos) await checkMedia();
  const built = await mkdtemp(join(tmpdir(), "handout-"));
  try {
    buildHandout(built);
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
      const pages: PageAt[] = [];
      for (const slide of slides) {
        const lastClick = clicks.get(slide.no) ?? 0;
        const [late] = lateParts(slide, lastClick);
        if (late !== undefined) {
          throw new Error(
            `slide ${String(slide.no)} (${slide.title}): its handout text has a part at click ${String(late.clicks)}, after its last click, ${String(lastClick)}`,
          );
        }
        if (!pagesEndAt(slide, lastClick)) {
          throw new Error(
            `slide ${String(slide.no)} (${slide.title}): handoutPages must end at its last click, ${String(lastClick)}`,
          );
        }
        for (const click of pageClicks(slide, lastClick)) {
          pages.push({ slide, click });
        }
      }
      await checkColumns(page, head, slides);
      const errors: string[] = [];
      const title = deck.headmatter["title"];
      const talk = typeof title === "string" ? title : first.title;
      const result = await use({
        page,
        head,
        pages,
        // a part's title is its first slide's: its section's
        title: part === null ? talk : `${talk}: ${first.title}`,
        errors,
      });
      const problems = [...served.problems(), ...errors];
      if (problems.length > 0) throw new Error(problems.join("\n"));
      return result;
    });
  } finally {
    await rm(built, { recursive: true, force: true });
  }
}

if (import.meta.main) {
  const { values, positionals } = parseArgs({
    options: {
      part: { type: "string" },
      out: { type: "string" },
      check: { type: "boolean", default: false },
    },
    allowPositionals: true,
  });
  const part = values.part === undefined ? null : Number(values.part);
  if (
    positionals.length > 0 ||
    (part !== null && (!Number.isInteger(part) || part < 1)) ||
    (values.check && values.out !== undefined)
  ) {
    console.error(USAGE);
    process.exit(2);
  }
  const what = part === null ? "the talk" : `part ${String(part)}`;
  if (values.check) {
    await withCheckedHandout(part, false, () => Promise.resolve());
    console.log(`the handout of ${what}: every column fits`);
  } else {
    const out =
      values.out ??
      (part === null ? "handout.pdf" : `handout-part-${String(part)}.pdf`);
    const pdf = await withCheckedHandout(part, true, async (handout) =>
      joined(
        await printAll(
          handout.page,
          handout.head,
          handout.pages,
          handout.errors,
        ),
        handout.title,
      ),
    );
    await writeFile(out, pdf);
    console.log(`${out}: the handout of ${what}`);
  }
}
