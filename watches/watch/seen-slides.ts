// What the audience sees on each slide at each click: its words, its
// pictures' alt text, and what is drawn. Read in a browser from a handout's
// build, because many words are in components and scripts, not in slides.md.
// For the handout's text export (handout-text.ts; docs/handout.md, "Export
// the text").

import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createJiti } from "jiti";
import type { Page } from "playwright-chromium";
import type * as HandoutBuild from "slidev-addon-handout/src/build.ts";
// `window.__handout__`
import type {} from "slidev-addon-handout/src/deck.ts";
import {
  openDeck,
  ORIGIN,
  paint,
  slideSettled,
  withBrowser,
} from "../art/browser.ts";
import { TALK } from "./deck.ts";
import type { WatchState } from "./state.ts";

/** What a slide shows at one click. */
export interface SeenClick {
  /** Its words, a text for each block of the page, the slide's own first and
   *  then its layers', in the page's order. Not the numbers of a scale
   *  (`data-scale`). */
  readonly words: readonly string[];
  /** The alt text of its photos, clips and labelled drawings. */
  readonly pictures: readonly string[];
  /** A name for what is drawn with no alt text (the watch, a map, a chart):
   *  the same for the same drawing. `null`: nothing is. */
  readonly drawing: string | null;
  /** Whether big words cover the whole slide (`BigWords`). Then its words are
   *  only those: what is under them does not show. */
  readonly covered: boolean;
}

/** Tabs that read slides at once. */
const TABS = 6;

/** The fields of the watch's state that say how a step goes, not what shows
 *  after it. */
const STEP_FIELDS: ReadonlySet<string> = new Set<keyof WatchState>([
  "flash",
  "flashAfterMove",
  "afterFlash",
  "later",
  "cut",
  "goLater",
  "move",
  "linger",
]);

/** What a page gives of a click: `SeenClick`, its drawing in two parts. */
interface PageReading extends Omit<SeenClick, "drawing"> {
  /** The state of the watch's still (`data-watch`), or `null`: no watch. */
  readonly watch: string | null;
  /** A digest of the drawings in SVG, or `null`: none. */
  readonly svg: string | null;
}

/** Reads the slide on the screen. It runs in the page. */
async function readPage(): Promise<PageReading> {
  const visible = (element: Element): boolean =>
    element.checkVisibility({
      opacityProperty: true,
      visibilityProperty: true,
    });
  // big words, but not on a card, are a screen over the whole slide
  const cover = [...document.querySelectorAll(".big-words:not(.card)")].find(
    visible,
  );
  const shows = (element: Element): boolean =>
    visible(element) && (!cover || cover.contains(element));
  const onScreen = ({ width, right, bottom, left, top }: DOMRect): boolean =>
    width > 0 &&
    right > 0 &&
    bottom > 0 &&
    left < innerWidth &&
    top < innerHeight;

  // each block's words: its text nodes, with a space where the page has a gap
  // or a new line
  const blocks = new Map<Element, { text: string; end: DOMRect }>();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const parent = node.parentElement;
    if (
      parent === null ||
      !node.textContent?.trim() ||
      parent.closest("script, style, noscript, [data-scale]") ||
      !shows(parent)
    ) {
      continue;
    }
    const range = document.createRange();
    range.selectNodeContents(node);
    const lines = [...range.getClientRects()].filter(onScreen);
    const [first] = lines;
    const last = lines.at(-1);
    if (!first || !last) continue;
    let block = parent;
    while (
      block.parentElement &&
      getComputedStyle(block).display.startsWith("inline")
    ) {
      block = block.parentElement;
    }
    const before = blocks.get(block);
    // the lines of a block can overlap a little
    const apart =
      before !== undefined &&
      (first.left - before.end.right > 1 ||
        Math.abs(first.top - before.end.top) > before.end.height / 2);
    blocks.set(block, {
      text: `${before?.text ?? ""}${apart ? " " : ""}${node.textContent}`,
      end: last,
    });
  }
  const inSlide = (block: Element): boolean =>
    block.closest(".slidev-layout") !== null;
  const words = [...blocks]
    .sort(([one], [other]) => Number(inSlide(other)) - Number(inSlide(one)))
    .map(([, { text }]) => text.replace(/\s+/g, " ").trim());

  const pictures = [
    ...document.querySelectorAll(
      "img[alt], [role='img'][aria-label], video[aria-label]",
    ),
  ]
    .filter(shows)
    .map(
      (picture) =>
        picture.getAttribute("alt") ?? picture.getAttribute("aria-label") ?? "",
    )
    .filter((alt) => alt !== "");

  const still = [
    ...document.querySelectorAll<HTMLElement>("[data-watch]"),
  ].find(shows);
  const watch = still?.dataset["watch"] ?? "null";
  // a callout's leader goes with its words
  const drawings = [
    ...document.querySelectorAll(
      "svg:not([role='img'], .callout-art, .map-label-leader)",
    ),
  ].filter(shows);
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(drawings.map((svg) => svg.outerHTML).join("")),
  );
  return {
    words,
    pictures,
    watch: watch === "null" ? null : watch,
    svg:
      drawings.length === 0
        ? null
        : [...new Uint8Array(digest)]
            .map((byte) => byte.toString(16).padStart(2, "0"))
            .join(""),
    covered: cover !== undefined,
  };
}

/** `SeenClick.drawing` of a page's reading. */
export function drawingOf({
  watch,
  svg,
}: Pick<PageReading, "watch" | "svg">): string | null {
  if (watch === null && svg === null) return null;
  const look: unknown =
    watch === null
      ? null
      : JSON.parse(watch, (key, value: unknown) =>
          STEP_FIELDS.has(key) ? undefined : value,
        );
  return JSON.stringify([look, svg]);
}

/** Shows slide `slide` at `click` in `tab`, and waits until it is still. */
async function show(tab: Page, slide: number, click: number): Promise<void> {
  await tab.evaluate(
    async ({ slide, click }) => {
      await window.__handout__?.go(slide, click);
    },
    { slide, click },
  );
  await slideSettled(tab, slide);
  // a word that fades out still shows
  await tab.evaluate(async () => {
    await Promise.all(
      document
        .getAnimations()
        .filter((animation) => animation instanceof CSSTransition)
        .map((fade) => fade.finished.catch(() => undefined)),
    );
  });
  await paint(tab);
}

/** What slide `slide` shows at each click, read in `tab`. */
async function readSlide(tab: Page, slide: number): Promise<SeenClick[]> {
  const clicks: SeenClick[] = [];
  let last = 0;
  for (let click = 0; click <= last; click++) {
    await show(tab, slide, click);
    // Slidev counts a slide's clicks as it draws the slide
    if (click === 0) {
      last = await tab.evaluate(() => window.__handout__?.lastClick() ?? 0);
    }
    const { words, pictures, covered, ...drawn } = await tab.evaluate(readPage);
    clicks.push({ words, pictures, covered, drawing: drawingOf(drawn) });
  }
  return clicks;
}

/** What each of the slides `numbers` of the build in `deck` shows. Throws if
 *  the deck has a page error or asks another host for something. */
export async function readSlides(
  deck: string,
  numbers: readonly number[],
): Promise<Map<number, readonly SeenClick[]>> {
  return withBrowser("chromium", async (browser) => {
    const { page, problems } = await openDeck(browser, deck, {
      // the slide's own size, twice
      viewport: { width: 1960, height: 1104 },
    });
    const more = Array.from(
      { length: Math.min(TABS, numbers.length) - 1 },
      () => page.context().newPage(),
    );
    const seen = new Map<number, readonly SeenClick[]>();
    const left = [...numbers];
    await Promise.all(
      [page, ...(await Promise.all(more))].map(async (tab) => {
        // print mode: each click is posed, and nothing moves by itself
        await tab.goto(`${ORIGIN}/1?print=clicks`);
        await tab.waitForFunction(() => window.__handout__ !== undefined);
        for (
          let slide = left.shift();
          slide !== undefined;
          slide = left.shift()
        ) {
          seen.set(slide, await readSlide(tab, slide));
        }
      }),
    );
    if (problems().length > 0) throw new Error(problems().join("\n"));
    return seen;
  });
}

/** What each of the slides `numbers` (Slidev's) shows, a `SeenClick` for each
 *  of its clicks from 0. Builds the deck first, as for the handout. */
export async function seenSlides(
  numbers: readonly number[],
): Promise<ReadonlyMap<number, readonly SeenClick[]>> {
  // Node does not run TypeScript that is in node_modules: jiti does
  const { buildDeck } = await createJiti(import.meta.url).import<
    typeof HandoutBuild
  >("slidev-addon-handout/src/build.ts");
  const deck = await mkdtemp(join(tmpdir(), "handout-text-"));
  try {
    buildDeck(TALK, deck);
    return await readSlides(deck, numbers);
  } finally {
    await rm(deck, { recursive: true, force: true });
  }
}
