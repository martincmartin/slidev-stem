// The article text of a slide: the text of the talk for readers, in a comment
// before the speaker notes (`<!-- article ... -->`). Slidev takes only a
// slide's last comment as its note, so the article text shows neither in the
// presenter view nor on the slide (../../../docs/export.md).
//
// `[click]` (or `[click:N]`, N clicks) splits it into parts, as in the notes:
// each part is said from its click on. In a part:
//   [figure]            a figure of the part's click goes here
//   [figure: alt text]  the same, with the figure's alt text
//   [figure 2-3]        one figure with steps, from click 2 to click 3
//   [figure 0-8 play]   a figure that plays its steps by itself; the parts of
//                       those clicks are its captions, not prose
//   [endcaptions]       in the part of a playing figure's last step: the
//                       captions end, and the text after it is prose, after
//                       the figure
//   [nofigure]          the part's click has no figure, even by default
// A quote block whose first line is `> [!aside] Title` is an aside. One whose
// first line is `> [!quote]` is a pull quote: each line after it is a line of
// the quote. `> [!quote script-1714]` gives the quote the talk's classes too.
// One whose first line is `> [!credit]` is a photo's credit: the page shows
// it small, under the figure before it.
// Case does not matter, in a marker or in the comment's first word:
// `[Figure 4]` is `[figure 4]`. A bracket that starts with a marker's word
// but is not a marker, such as `[click 2]`, is an error, not prose.
// The rest is prose: a block for each paragraph, table or list, so that an
// aside can sit beside one paragraph (plan.ts).
//
// No Slidev and no DOM here: the preparser (setup/preparser.ts) and the
// tests use it.

import MarkdownExit from "markdown-exit";

/** The article text's Markdown, with the typographer: smart quotes, and `--`
 *  as an en dash. Slidev renders a slide's speaker notes without it. */
export const MARKDOWN = MarkdownExit({ html: true, typographer: true });

/** A figure placed in the article text. */
export interface FigureMarker {
  readonly kind: "figure";
  /** The first and the last click that the figure shows, or `null`: the
   *  part's own click. */
  readonly from: number | null;
  readonly to: number | null;
  /** The figure plays its steps by itself, with captions. */
  readonly play: boolean;
  readonly alt: string | null;
}

/** `[endcaptions]`: a playing figure's captions end here, and the text
 *  after it is prose. */
export interface EndCaptionsMarker {
  readonly kind: "endcaptions";
}

export interface ProseBlock {
  readonly kind: "prose";
  readonly markdown: string;
}

export interface AsideBlock {
  readonly kind: "aside";
  readonly title: string;
  readonly markdown: string;
}

/** A photo's credit, under the figure before it. */
export interface CreditBlock {
  readonly kind: "credit";
  readonly markdown: string;
}

/** A pull quote: words that the page shows large, a line for each line. */
export interface QuoteBlock {
  readonly kind: "quote";
  /** The talk's CSS classes for the quote, such as its font. */
  readonly classes: readonly string[];
  /** Each line, in Markdown here; in the plan, in the output's format. */
  readonly lines: readonly string[];
}

export type ArticleTextBlock =
  | ProseBlock
  | AsideBlock
  | QuoteBlock
  | CreditBlock
  | FigureMarker
  | EndCaptionsMarker;

export interface ArticleTextPart {
  /** The click from which the part is said. */
  readonly clicks: number;
  readonly blocks: readonly ArticleTextBlock[];
  /** `[nofigure]`: no figure for the part's click, even by default. */
  readonly noFigure: boolean;
}

const ARTICLE_COMMENT = /<!--\s*article\s*\n([\s\S]*?)-->/i;
const CLICK = /\[click(?::(\d+))?\]/gi;
const FIGURE =
  /\[figure(?:\s+(\d+)(?:-(\d+))?)?(?:\s+(play))?(?::\s*([^\]]*?))?\s*\]|\[nofigure\]|\[endcaptions\]/gi;
/** A bracket that starts with a marker's word: after the markers are taken
 *  out, one is a marker written wrong, such as `[click 2]` or `[figure two]`. */
const MARKER_WORD = /\[\s*(?:figure|nofigure|endcaptions|click)\b[^\]\n]*\]?/i;
const ASIDE = /^>\s*\[!aside\]\s*(.*)$/i;
const QUOTE = /^>\s*\[!quote((?:\s+[\w-]+)*)\]\s*$/i;
const CREDIT = /^>\s*\[!credit\]\s*$/i;

/** The article comment's text, or `null` if the slide has none. */
export function articleCommentText(content: string): string | null {
  return ARTICLE_COMMENT.exec(content)?.[1] ?? null;
}

/** Whether a speaker note is the article comment: the article comment was the
 *  slide's last, so Slidev took it as the note, and the presenter view would
 *  show it. */
export function noteIsArticleText(note: string): boolean {
  return /^\s*article\s*\n/i.test(note);
}

/** The top-level blocks of `markdown`: each paragraph, table or list, as
 *  Markdown. Throws on text outside every block, such as a link's reference
 *  definition: a block rendered alone would lose it. */
function paragraphs(markdown: string): string[] {
  const lines = markdown.split("\n");
  const ranges = MARKDOWN.parse(markdown).flatMap((token) =>
    token.level === 0 && token.nesting !== -1 && token.map ? [token.map] : [],
  );
  const outside = lines.find(
    (line, index) =>
      line.trim() !== "" &&
      !ranges.some(([start, end]) => index >= start && index < end),
  );
  if (outside !== undefined) {
    throw new Error(`article text: not in a paragraph: ${outside}`);
  }
  return ranges.map(([start, end]) =>
    lines.slice(start, end).join("\n").trim(),
  );
}

/** The lines of the quote block whose first line is `lines[index]`, after
 *  that line, without their `>`. */
function quoteBody(lines: readonly string[], index: number): string[] {
  const body: string[] = [];
  for (const line of lines.slice(index + 1)) {
    if (!/^\s*>/.test(line)) break;
    body.push(line.replace(/^\s*>\s?/, ""));
  }
  return body;
}

/** `text` without its `> [!credit]` blocks, and the Markdown of each, in
 *  order: the handout shows them apart from its text
 *  (../../handout/text.ts). */
export function splitCredits(text: string): {
  readonly text: string;
  readonly credits: readonly string[];
} {
  const lines = text.split("\n");
  const rest: string[] = [];
  const credits: string[] = [];
  for (let index = 0; index < lines.length; index++) {
    const line = lines[index] ?? "";
    if (!CREDIT.test(line.trim())) {
      rest.push(line);
      continue;
    }
    const body = quoteBody(lines, index);
    index += body.length;
    credits.push(body.join("\n").trim());
  }
  return { text: rest.join("\n"), credits };
}

/** The prose, the asides, the quotes and the credits of `text`, in order. */
function textBlocks(
  text: string,
): (ProseBlock | AsideBlock | QuoteBlock | CreditBlock)[] {
  const blocks: (ProseBlock | AsideBlock | QuoteBlock | CreditBlock)[] = [];
  const prose: string[] = [];
  const flush = (): void => {
    for (const markdown of paragraphs(prose.join("\n"))) {
      blocks.push({ kind: "prose", markdown });
    }
    prose.length = 0;
  };
  const lines = text.split("\n");
  for (let index = 0; index < lines.length; index++) {
    const line = lines[index] ?? "";
    const aside = ASIDE.exec(line.trim());
    const quote = QUOTE.exec(line.trim());
    const credit = CREDIT.test(line.trim());
    if (!aside && !quote && !credit) {
      prose.push(line);
      continue;
    }
    flush();
    const body = quoteBody(lines, index);
    index += body.length;
    if (credit) {
      blocks.push({ kind: "credit", markdown: body.join("\n").trim() });
      continue;
    }
    if (quote) {
      blocks.push({
        kind: "quote",
        classes: (quote[1] ?? "").trim().split(/\s+/).filter(Boolean),
        lines: body.map((each) => each.trim()).filter(Boolean),
      });
      continue;
    }
    blocks.push({
      kind: "aside",
      title: (aside?.[1] ?? "").trim(),
      markdown: body.join("\n").trim(),
    });
  }
  flush();
  return blocks;
}

function clickNumber(text: string | undefined): number | null {
  return text === undefined ? null : Number(text);
}

/** One part's blocks (with its markers) and its `[nofigure]`. Throws on a
 *  figure whose range runs backward, and on a marker written wrong
 *  (`MARKER_WORD`). */
function partOf(clicks: number, text: string): ArticleTextPart {
  const wrong = MARKER_WORD.exec(text.replace(FIGURE, ""));
  if (wrong) {
    throw new Error(
      `article text: not a marker: ${wrong[0]}; the markers are [click], [click:N], [figure], [figure N], [figure N-M], [figure N-M play], each with an optional ": alt text", [nofigure] and [endcaptions]`,
    );
  }
  const blocks: ArticleTextBlock[] = [];
  let noFigure = false;
  let start = 0;
  for (const match of text.matchAll(FIGURE)) {
    blocks.push(...textBlocks(text.slice(start, match.index)));
    start = match.index + match[0].length;
    if (match[0].toLowerCase() === "[nofigure]") {
      noFigure = true;
      continue;
    }
    if (match[0].toLowerCase() === "[endcaptions]") {
      blocks.push({ kind: "endcaptions" });
      continue;
    }
    const from = clickNumber(match[1]);
    const to = match[2] === undefined ? from : clickNumber(match[2]);
    if (from !== null && to !== null && to < from) {
      throw new Error(`article text: ${match[0]} runs backward`);
    }
    const alt = match[4]?.trim() ?? "";
    blocks.push({
      kind: "figure",
      from,
      to,
      play: match[3] !== undefined,
      alt: alt === "" ? null : alt,
    });
  }
  blocks.push(...textBlocks(text.slice(start)));
  return { clicks, blocks, noFigure };
}

/** A piece of a comment that is said from one click on. */
export interface ClickPart {
  /** The click from which the piece is said. */
  readonly clicks: number;
  readonly text: string;
}

/** `text` split at its `[click]` and `[click:N]` markers, as Slidev splits
 *  the notes: each piece, empty ones too, in order. The article text and
 *  the handout text (../../handout/text.ts) split so. */
export function clickParts(text: string): ClickPart[] {
  const parts: ClickPart[] = [];
  let clicks = 0;
  let start = 0;
  for (const match of text.matchAll(CLICK)) {
    parts.push({ clicks, text: text.slice(start, match.index) });
    clicks += Number(match[1] ?? 1);
    start = match.index + match[0].length;
  }
  parts.push({ clicks, text: text.slice(start) });
  return parts;
}

/** The parts of a slide's article text, in order of their clicks. A part with no text
 *  and no marker is left out. */
export function parseArticleText(text: string): ArticleTextPart[] {
  return clickParts(text)
    .map(({ clicks, text: partText }) => partOf(clicks, partText))
    .filter((part) => part.blocks.length > 0 || part.noFigure);
}
