// A page of the handout: on the left, the slide at one click, as Slidev prints
// it; on the right, the column of the slide's handout text up to that click
// (../docs/handout.md, "The page"). The page is as tall as the slide. Its size
// and the slide's share of it: ../tasks/2026-12-10-handout/PLAN.md. No
// browser here: pdf.ts prints the page, and the tests read its HTML.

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
/** The slide's share of the page's width: the column has the rest. */
export const SLIDE_SHARE = 2 / 3;
/** The page, in CSS px. */
export const PAGE = {
  width: CANVAS.width / SLIDE_SHARE,
  height: CANVAS.height,
} as const;
/** The page's printed width, in inches: PowerPoint's widescreen slide's, so
 *  that a viewer's 100% is about a laptop's window. */
const PAGE_WIDTH_IN = 40 / 3;
const CSS_PX_PER_IN = 96;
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
const STYLE = `
html, body { margin: 0; }
.slidev-layout.handout-page {
  display: flex;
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
  flex: 1;
  min-width: 0;
  box-sizing: border-box;
  padding: 36px 32px;
  border-left: 1px solid var(--palette-border);
  font-size: 18px;
  line-height: 1.45;
  overflow: hidden;
}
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

/** The HTML of the page of one click: the deck's style sheets, the slide
 *  in an iframe at `slidePath` (`printedSlidePath`), and `column`. */
export function pageHtml(
  head: DeckHead,
  slidePath: string,
  column: Column,
): string {
  return `<!DOCTYPE html>
<html lang="en" class="${attribute(head.htmlClass)}">
<head>
<meta charset="utf-8">
${head.links.join("\n")}
<style>${STYLE}</style>
</head>
<body>
<div class="slidev-layout handout-page">
<iframe class="handout-slide" src="${attribute(slidePath)}" scrolling="no"></iframe>
<div class="handout-column">${partsHtml(column.earlier, "earlier")}${partsHtml(column.newest, "newest")}</div>
</div>
</body>
</html>
`;
}
