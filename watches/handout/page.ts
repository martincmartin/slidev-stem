// A page of the handout: on top, the slide at one click, as Slidev prints it;
// under it, its photos' captions and the column of the slide's handout text
// up to that click, as wide as the slide (../docs/handout.md, "The page"). The layout and its size:
// ../tasks/2026-12-10-handout/. No browser here: pdf.ts prints the page, the
// handout page on the dev server (HandoutPage.vue) shows it, and the tests
// read its HTML.

import { partHtml } from "./text.ts";
import type { Column, HandoutPart } from "./text.ts";

/** Slidev's canvas, in CSS px: its defaults (`canvasWidth` 980,
 *  `aspectRatio` 16/9), with its height rounded up, as Slidev rounds it
 *  (`slideHeight` in @slidev/client's env.ts). An iframe of another size
 *  fits the slide inside it with a hairline of the iframe's white at its
 *  edges. pdf.ts refuses a talk that sets either option. */
export const CANVAS = {
  width: 980,
  height: Math.ceil((980 * 9) / 16),
} as const;
/** The column's height, as a share of the slide's: its padding included
 *  (the user's choice, for now: the longest handout text then needed 59%). */
export const COLUMN_SHARE = 0.6;
/** The column's height, in CSS px. */
export const COLUMN_HEIGHT = Math.round(CANVAS.height * COLUMN_SHARE);
/** The page, in CSS px: the slide, and the column under it. */
export const PAGE = {
  width: CANVAS.width,
  height: CANVAS.height + COLUMN_HEIGHT,
} as const;
/** The page's printed width, in inches: US Letter's, so that a viewer's
 *  100% shows the whole page in a laptop's window (816 by 735 px). */
const PAGE_WIDTH_IN = 8.5;
const CSS_PX_PER_IN = 96;
/** The captions' line, in CSS px: its type (the house's size for credits,
 *  ../../docs/legibility.md), its height, and the space over it. It stands in
 *  the column's top padding, so a line of captions does not move the text;
 *  a second line does. */
const CAPTION = { fontSize: 14, lineHeight: 19, above: 8 } as const;
/** The column's padding at its top and bottom, in CSS px. */
const COLUMN_PADDING = 36;
/** `page.pdf`'s scale: the page's CSS px to its printed size. */
export const PDF_SCALE = (PAGE_WIDTH_IN * CSS_PX_PER_IN) / PAGE.width;
/** The page's printed size, as `page.pdf` takes it. */
export const PRINTED = {
  width: `${String(PAGE_WIDTH_IN)}in`,
  height: `${String((PAGE.height * PDF_SCALE) / CSS_PX_PER_IN)}in`,
} as const;

/** What a page takes from the built deck's index.html: its style sheets'
 *  `<link>`s (the deck's fonts, its palette and the house type) and the
 *  class of its `<html>` (the palette's). */
export interface DeckHead {
  readonly links: readonly string[];
  readonly htmlClass: string;
}

/** The head of a built deck's index.html. */
export function deckHead(index: string): DeckHead {
  const links = index.match(/<link\b[^>]*\brel="stylesheet"[^>]*>/g) ?? [];
  if (links.length === 0) throw new Error("index.html: no style sheet");
  const htmlClass = /<html\b[^>]*\bclass="([^"]*)"/.exec(index)?.[1] ?? "";
  return { links, htmlClass };
}

/** `text` for an HTML attribute's value in double quotes. */
function attribute(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;");
}

/** The address of slide `slide` printed at click `click`: the page that
 *  `slidev export --per-slide --with-clicks` prints. */
export function printedSlidePath(slide: number, click: number): string {
  return `/${String(slide)}?print=clicks&clicks=${String(click)}`;
}

function partsHtml(parts: readonly HandoutPart[], kind: string): string {
  return parts
    .map((part) => `<div class="handout-${kind}">${partHtml(part)}</div>`)
    .join("");
}

/** The style of a page. The page is a `.slidev-layout`, so that it has the
 *  palette's roles and the house type, as a slide has them; the rules here
 *  are more specific than Slidev's own for a layout's padding and lists. */
export const PAGE_STYLE = `
html, body { margin: 0; }
.slidev-layout.handout-page {
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  width: ${String(PAGE.width)}px;
  height: ${String(PAGE.height)}px;
  padding: 0;
  overflow: hidden;
}
.handout-page .handout-slide {
  display: block;
  flex: none;
  width: ${String(CANVAS.width)}px;
  height: ${String(CANVAS.height)}px;
  border: 0;
}
.handout-page .handout-column {
  flex: none;
  height: ${String(COLUMN_HEIGHT)}px;
  box-sizing: border-box;
  padding: ${String(COLUMN_PADDING)}px 32px;
  border-top: 1px solid var(--palette-border);
  font-size: 18px;
  line-height: 1.45;
  overflow: hidden;
}
.handout-page .handout-captions {
  display: flex;
  justify-content: space-between;
  gap: 24px;
  margin: ${String(CAPTION.above - COLUMN_PADDING)}px 0 ${String(COLUMN_PADDING - CAPTION.above - CAPTION.lineHeight)}px;
  color: var(--palette-muted);
  font-size: ${String(CAPTION.fontSize)}px;
  line-height: ${String(CAPTION.lineHeight)}px;
}
.handout-page .handout-captions .handout-caption p { margin: 0; }
.handout-page .handout-earlier { color: var(--palette-muted); }
.handout-page .handout-column p { margin: 0 0 0.6em; line-height: inherit; }
.handout-page .handout-column ul,
.handout-page .handout-column ol { margin: 0 0 0.6em; padding-left: 1.2em; }
.handout-page .handout-column li {
  margin: 0 0 0.3em;
  padding-left: 0;
  line-height: inherit;
}
.handout-page .handout-column a { color: var(--palette-accent); }
`;

/** The HTML inside a column: its photos' captions in a row, if it has any,
 *  then its earlier parts, then its newest. */
export function columnHtml(column: Column): string {
  const captions =
    column.captions.length === 0
      ? ""
      : `<div class="handout-captions">${partsHtml(column.captions, "caption")}</div>`;
  return `${captions}${partsHtml(column.earlier, "earlier")}${partsHtml(column.newest, "newest")}`;
}

/** A page's HTML, with `slide` (HTML) on top and `column` under it. */
function pageBody(slide: string, column: Column): string {
  return `<div class="slidev-layout handout-page">
${slide}
<div class="handout-column">${columnHtml(column)}</div>
</div>`;
}

/** A document in the deck's style sheets, with `body`. */
function documentHtml(head: DeckHead, body: string): string {
  return `<!DOCTYPE html>
<html lang="en" class="${attribute(head.htmlClass)}">
<head>
<meta charset="utf-8">
${head.links.join("\n")}
<style>${PAGE_STYLE}</style>
</head>
<body>
${body}
</body>
</html>
`;
}

/** The HTML of the page of one click: the deck's style sheets, the slide
 *  in an iframe at `slidePath` (`printedSlidePath`), and `column`. */
export function pageHtml(
  head: DeckHead,
  slidePath: string,
  column: Column,
): string {
  return documentHtml(
    head,
    pageBody(
      `<iframe class="handout-slide" src="${attribute(slidePath)}" scrolling="no"></iframe>`,
      column,
    ),
  );
}

/** A page for each of `columns`, each with an empty box for its slide, as
 *  HTML: a column's layout does not depend on its slide, so a check lays
 *  out the columns of many pages at once (`columnOverflows`). */
export function slidelessPages(columns: readonly Column[]): string {
  return columns
    .map((column) => pageBody('<div class="handout-slide"></div>', column))
    .join("\n");
}

/** A document of `slidelessPages(columns)`, in the deck's style sheets. */
export function columnsHtml(
  head: DeckHead,
  columns: readonly Column[],
): string {
  return documentHtml(head, slidelessPages(columns));
}

/** How much too tall for its column the text of each column in `root` is,
 *  in CSS px, in order: 0 if it fits. It runs in the page, so it uses no
 *  import: pdf.ts gives it to Playwright, and HandoutPage.vue calls it. */
export function columnOverflows(root: ParentNode): number[] {
  return Array.from(
    root.querySelectorAll(".handout-column"),
    (column) => column.scrollHeight - column.clientHeight,
  );
}
