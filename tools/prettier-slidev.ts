// A Prettier plugin for a Slidev deck: prettier-plugin-slidev's parser, but
// it first refuses `*` in math (prettier-math.ts), and it wraps the prose of
// the two comments that hold Markdown for people:
//
// - a slide's speaker notes: its last comment, when the comment ends the
//   slide (Slidev's rule, and prettier-plugin-slidev's);
// - a slide's narration, `<!-- narration … -->`, which a talk's article shows
//   (watches/docs/article.md).
//
// Prettier copies any other HTML comment as it is, and so it left these too.
// Both are Markdown, so a line break inside a paragraph is a space, and
// wrapping changes the file, not what anyone sees. A marker in them
// (`[click]`, `[figure: …]`) is found anywhere in its text, so it may move
// within its paragraph. Other comments are left as they are: they hold notes
// for whoever edits the deck, some with lists, numbers or sketches that a
// Markdown wrap would join.
//
// The root's .prettierrc loads it in the deck override, after
// prettier-plugin-slidev, whose printer prints what this parser returns. So
// it covers each deck file: `slides.md` and each file that it imports
// (docs/talks.md, "Add a deck file").
import type { Parser, ParserOptions } from "prettier";
import { format } from "prettier";
import slidevPlugin from "prettier-plugin-slidev";
import { refusingStarsInMath } from "./prettier-math.ts";

/** The first word of a narration comment, as the plugin writes it. The
 *  article takes it in any case, so `<!-- Narration` becomes this. */
const NARRATION_WORD = "narration";
/** A narration comment in a slide's content, and its body after the word,
 *  as the article reads them (watches/addons/narration/narration.ts). */
const NARRATION = /<!--\s*narration\s*\n([\s\S]*?)-->/gi;
/** A note that is a narration: the comment that ends its slide. */
const NARRATION_NOTE = /^narration\s*\n/i;

/** A quote block whose first line is a marker, `> [!kind …]`, and the lines
 *  that quote after it. The marker line is syntax: the article reads an
 *  aside's title, a pull quote's classes, or a credit from it
 *  (watches/docs/article.md). */
const MARKED_QUOTE = /^>[ \t]*\[!(\w+)[^\]\n]*\][^\n]*(?:\n>[^\n]*)*/gm;
/** The marker of a pull quote, each of whose lines is a line of the quote. */
const LINE_BY_LINE = "quote";
/** What stands for a marked quote block while the rest is wrapped: one
 *  word, which a wrap cannot break. */
const KEPT = (index: number): string => `KEPTQUOTEBLOCK${String(index)}X`;
/** A quote block's prefix, which its wrapped text loses from the width. */
const QUOTE_PREFIX = "> ";

/** Prettier's wrap of `markdown` at `printWidth`, with no newline at its
 *  end. */
async function prettierWrapped(
  markdown: string,
  printWidth: number,
): Promise<string> {
  const text = await format(markdown, {
    parser: "markdown",
    proseWrap: "always",
    printWidth,
  });
  return text.trimEnd();
}

/** A marked quote block, wrapped: its marker line as it is, and its text
 *  after it wrapped, unless it is a pull quote, which keeps its lines. */
async function markedQuoteWrapped(
  block: string,
  kind: string,
  printWidth: number,
): Promise<string> {
  const [marker, ...lines] = block.split("\n");
  if (kind.toLowerCase() === LINE_BY_LINE || lines.length === 0) return block;
  const inner = lines.map((line) => line.replace(/^>[ \t]?/, "")).join("\n");
  const text = await wrapped(inner, printWidth - QUOTE_PREFIX.length);
  const quoted = text
    .split("\n")
    .map((line) => (line === "" ? ">" : `${QUOTE_PREFIX}${line}`));
  // a blank line after the marker, if the block has one, stays
  const gap = /^>\s*$/.test(lines[0] ?? "") ? [">"] : [];
  return [marker ?? "", ...gap, ...quoted].join("\n");
}

/** `markdown`, wrapped at `printWidth`, with no newline at its end. A marked
 *  quote block keeps its marker line (`markedQuoteWrapped`). */
export async function wrapped(
  markdown: string,
  printWidth: number,
): Promise<string> {
  const blocks = Array.from(markdown.matchAll(MARKED_QUOTE));
  const kept = await Promise.all(
    blocks.map((match) =>
      markedQuoteWrapped(match[0], match[1] ?? "", printWidth),
    ),
  );
  let index = 0;
  // each block a paragraph of its own, so that the wrap joins it to nothing
  const standIns = markdown.replace(
    MARKED_QUOTE,
    () => `\n\n${KEPT(index++)}\n\n`,
  );
  const text = await prettierWrapped(standIns, printWidth);
  return kept.reduce(
    (result, block, at) => result.replace(KEPT(at), () => block),
    text,
  );
}

/** A narration comment's body (after its first word), wrapped, as a comment:
 *  the word on the first line, and a blank line before and after the text. */
async function narrationComment(
  body: string,
  printWidth: number,
): Promise<string> {
  const text = await wrapped(body, printWidth);
  return `<!-- ${NARRATION_WORD}\n\n${text}\n\n-->`;
}

/** `content` with each narration comment's prose wrapped. */
export async function withNarrationWrapped(
  content: string,
  printWidth: number,
): Promise<string> {
  const comments = Array.from(content.matchAll(NARRATION));
  const replacements = await Promise.all(
    comments.map((match) => narrationComment(match[1] ?? "", printWidth)),
  );
  let index = 0;
  return content.replace(NARRATION, () => replacements[index++] ?? "");
}

/** A note (the inside of a slide's last comment), wrapped. A narration that
 *  ends its slide is the note, as Slidev reads it; it keeps its first word. */
export async function noteWrapped(
  note: string,
  printWidth: number,
): Promise<string> {
  const trimmed = note.trim();
  if (NARRATION_NOTE.test(trimmed)) {
    const body = trimmed.slice(NARRATION_WORD.length);
    return `${NARRATION_WORD}\n\n${await wrapped(body, printWidth)}`;
  }
  return wrapped(trimmed, printWidth);
}

/** What this plugin reads of a slide: prettier-plugin-slidev's `info`. */
interface SlideInfo {
  content: string;
  note?: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

/** The slides' infos of prettier-plugin-slidev's tree. Throws if the tree is
 *  not the shape that this plugin knows: the plugin has changed. */
function slideInfos(tree: unknown): SlideInfo[] {
  const slides = isRecord(tree) ? tree["slides"] : undefined;
  if (!Array.isArray(slides)) {
    throw new Error("prettier-plugin-slidev's tree has no slides");
  }
  return slides.map((slide: unknown) => {
    const info = isRecord(slide) ? slide["info"] : undefined;
    if (
      !isRecord(info) ||
      typeof info["content"] !== "string" ||
      !(info["note"] === undefined || typeof info["note"] === "string")
    ) {
      throw new Error("a slide of prettier-plugin-slidev's tree has no info");
    }
    // the shape is checked above
    return info as unknown as SlideInfo;
  });
}

/** `parser`, but its slides' notes and narration are wrapped. */
function wrappingComments(parser: Parser<unknown>): Parser<unknown> {
  return {
    ...parser,
    async parse(text: string, options: ParserOptions<unknown>) {
      const tree: unknown = await parser.parse(text, options);
      const { printWidth } = options;
      await Promise.all(
        slideInfos(tree).map(async (info) => {
          info.content = await withNarrationWrapped(info.content, printWidth);
          if (info.note !== undefined) {
            info.note = await noteWrapped(info.note, printWidth);
          }
        }),
      );
      return tree;
    },
  };
}

const slidevParser = slidevPlugin.parsers?.["slidev"];
if (slidevParser === undefined) {
  throw new Error("prettier-plugin-slidev has no slidev parser");
}

// the math check reads the text as written, before any wrap
export const parsers: Record<string, Parser<unknown>> = {
  slidev: refusingStarsInMath(wrappingComments(slidevParser)),
};
