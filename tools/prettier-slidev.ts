// A Prettier plugin for a Slidev deck: prettier-plugin-slidev's parser, but
// it first refuses `*` in math (prettier-math.ts), and it wraps the prose of
// the comments that hold Markdown for people:
//
// - a slide's speaker notes: its last comment, when the comment ends the
//   slide (Slidev's rule, and prettier-plugin-slidev's);
// - a slide's article text, `<!-- article … -->`, which a talk's article shows
//   (watches/docs/article.md);
// - a slide's handout text, `<!-- handout … -->`, which a talk's handout shows
//   (watches/docs/handout.md).
//
// Its option `commentProseWrap` says whether it wraps them
// (docs/talks.md, "Add a deck file").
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
import type { Parser, ParserOptions, SupportOptions } from "prettier";
import { format } from "prettier";
import { parsers as markdownParsers } from "prettier/plugins/markdown";
import slidevPlugin from "prettier-plugin-slidev";
import { refusingStarsInMath } from "./prettier-math.ts";
import { slidevParserFor } from "./slidev-parser.ts";

/** The first words of the comments for readers: the article text and the
 *  handout text. The plugin writes each in lower case; the article and the
 *  handout take it in any case, so `<!-- Article` becomes `article`. */
const READER_WORDS = "article|handout";
/** A comment for readers in a slide's content, its first word, and its body
 *  after the word, as the article and the handout read them
 *  (watches/addons/article/comment.ts, and src/text.ts of
 *  slidev-addon-handout). */
const READER_COMMENT = new RegExp(
  `<!--\\s*(${READER_WORDS})\\s*\\n([\\s\\S]*?)-->`,
  "gi",
);
/** A note that is a comment for readers: the comment that ends its slide. */
const READER_NOTE = new RegExp(`^(${READER_WORDS})\\s*\\n`, "i");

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
/** A `KEPT` stand-in with the blank lines around it. */
const KEPT_PADDED = /\n{2,}(KEPTQUOTEBLOCK\d+X)\n{2,}/g;
/** A quote block's prefix, which its wrapped text loses from the width. */
const QUOTE_PREFIX = "> ";

/** A node of Prettier's Markdown tree (mdast), as `readerBlocks` reads
 *  it. */
interface MarkdownNode {
  readonly type?: string;
  readonly value?: unknown;
  readonly children?: readonly MarkdownNode[];
  readonly position?: {
    readonly start: { readonly line: number; readonly offset: number };
    readonly end: { readonly offset: number };
  };
}

/** The tree of `markdown`, as Prettier's Markdown parser reads it. */
async function markdownTree(markdown: string): Promise<MarkdownNode> {
  // the Markdown parser reads no option
  return (await markdownParsers.markdown.parse(
    markdown,
    {} as ParserOptions<unknown>,
  )) as MarkdownNode;
}

/** `node` as a reader sees it: without its positions, and with each run of
 *  white space in a text as one space, as a line break in a paragraph is.
 *  Code and HTML keep their white space. */
function seen(node: MarkdownNode): unknown {
  return {
    ...node,
    position: undefined,
    ...(node.type === "text" && typeof node.value === "string"
      ? { value: node.value.replace(/\s+/g, " ") }
      : {}),
    ...(node.children === undefined
      ? {}
      : { children: node.children.map(seen) }),
  };
}

/** The top-level blocks of `markdown`, as Prettier's Markdown parser reads
 *  them: each as a reader sees it (`seen`), and each with its first line in
 *  `markdown`. */
async function readerBlocks(
  markdown: string,
): Promise<{ readonly seen: string; readonly line: number }[]> {
  const tree = await markdownTree(markdown);
  return (tree.children ?? []).map((block) => ({
    seen: JSON.stringify(seen(block)),
    line: block.position?.start.line ?? 1,
  }));
}

/** Throws if a reader would see `wrapped` otherwise than `markdown`, as
 *  Prettier's Markdown parser reads them. The message names the first line,
 *  in `markdown`, of the first block that changes. */
async function refuseChangedReading(
  markdown: string,
  wrapped: string,
): Promise<void> {
  // the wrap drops blank lines before and after the text, which a reader
  // does not see
  if (wrapped === markdown.replace(/^\s*\n/, "").replace(/\n\s*$/, "")) {
    return;
  }
  const before = await readerBlocks(markdown);
  const after = await readerBlocks(wrapped);
  const reading = (blocks: readonly { seen: string }[]): string =>
    blocks.map((block) => block.seen).join("\n");
  if (reading(before) === reading(after)) return;
  // a block that the wrap adds at the end changes the last block
  const changed =
    before.find((block, index) => block.seen !== after[index]?.seen) ??
    before.at(-1);
  const first = markdown.split("\n")[(changed?.line ?? 1) - 1] ?? "";
  throw new Error(
    `the wrap changes what a reader sees in the paragraph that starts:\n${first}\nA word moved to the start or end of a line became Markdown syntax: rewrite the sentence (docs/talks.md, "Add a deck file")`,
  );
}

/** A space that Prettier does not break a line at, and that Markdown reads
 *  as white space: FOUR-PER-EM SPACE, which no deck uses. */
const HOLD = "\u2005";
/** The spaces before a word that is Markdown syntax at the start of a line,
 *  and after one at the end of a line, which a wrap must not break.
 *  Prettier holds some itself: `-`, `+`, `#`, `>`, `1.`. These are the
 *  others: a dash or an equals sign alone (a heading's underline), `***`
 *  and `___` alone (a rule), ``` and `~~~` (code), `<` (HTML), and a
 *  backslash at the end of a word (a line break). */
const BREAKS_TO_HOLD =
  /(?<=\S)(?<!^[ \t>]*) +(?=(?:-{2,}|=+|\*{3,}|_{3,})(?:[\t\n ]|$)|`{3}|~{3}|<)|(?<=\\) +(?=\S)/gm;

/** `markdown`, with each space that `BREAKS_TO_HOLD` finds in the text of a
 *  paragraph, the prose that the wrap wraps, as `HOLD`. A space in code, in
 *  a table or before a quote's or a list's text stays a space. */
async function holdingBreaks(markdown: string): Promise<string> {
  if (markdown.search(BREAKS_TO_HOLD) === -1) return markdown;
  const ranges: { readonly start: number; readonly end: number }[] = [];
  const visit = (node: MarkdownNode, inParagraph: boolean): void => {
    if (node.type === "text" && inParagraph && node.position !== undefined) {
      ranges.push({
        start: node.position.start.offset,
        end: node.position.end.offset,
      });
    }
    for (const child of node.children ?? []) {
      visit(child, inParagraph || node.type === "paragraph");
    }
  };
  visit(await markdownTree(markdown), false);
  return markdown.replace(BREAKS_TO_HOLD, (spaces: string, at: number) =>
    ranges.some(({ start, end }) => start <= at && at < end) ? HOLD : spaces,
  );
}

/** Prettier's wrap of `markdown` at `printWidth`, with no newline at its
 *  end. A wrap can move a word that is Markdown syntax to the start or the
 *  end of a line: a spaced dash alone on a line under text is a heading's
 *  underline, `~~~` opens code, and a backslash at the end of a line is a
 *  line break. So the wrap keeps such a word on the line of the word next
 *  to it (`BREAKS_TO_HOLD`), and a line can run a word past the print width.
 *  If a reader would still see the text otherwise, it throws
 *  (`refuseChangedReading`, docs/talks.md, "Add a deck file"). */
async function prettierWrapped(
  markdown: string,
  printWidth: number,
): Promise<string> {
  if (markdown.includes(HOLD)) {
    throw new Error(
      "a note or a comment for readers has a FOUR-PER-EM SPACE (U+2005), which the wrap uses: write a space",
    );
  }
  const held = (
    await format(await holdingBreaks(markdown), {
      parser: "markdown",
      proseWrap: "always",
      printWidth,
      // a code example in a note is the author's, as written
      embeddedLanguageFormatting: "off",
    })
  ).trimEnd();
  const text = held.replaceAll(HOLD, " ");
  await refuseChangedReading(markdown, text);
  return text;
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
  const standIns = markdown
    .replace(MARKED_QUOTE, () => `\n\n${KEPT(index++)}\n\n`)
    // one blank line around each, as the wrap leaves it, so that a wrap that
    // changes nothing gives the same text
    .replace(KEPT_PADDED, "\n\n$1\n\n");
  const text = await prettierWrapped(standIns, printWidth);
  return kept.reduce(
    (result, block, at) => result.replace(KEPT(at), () => block),
    text,
  );
}

/** A comment for readers, its first word `word` and its body after the
 *  word, wrapped, as a comment: the word in lower case on the first line,
 *  and a blank line before and after the text. */
async function readerComment(
  word: string,
  body: string,
  printWidth: number,
): Promise<string> {
  const text = await wrapped(body, printWidth);
  return `<!-- ${word.toLowerCase()}\n\n${text}\n\n-->`;
}

/** `content` with the prose of each comment for readers wrapped. */
export async function withReaderTextWrapped(
  content: string,
  printWidth: number,
): Promise<string> {
  const comments = Array.from(content.matchAll(READER_COMMENT));
  const replacements = await Promise.all(
    comments.map((match) =>
      readerComment(match[1] ?? "", match[2] ?? "", printWidth),
    ),
  );
  let index = 0;
  return content.replace(READER_COMMENT, () => replacements[index++] ?? "");
}

/** A note (the inside of a slide's last comment), wrapped. A comment for
 *  readers that ends its slide is the note, as Slidev reads it; it keeps its
 *  first word, in lower case. */
export async function noteWrapped(
  note: string,
  printWidth: number,
): Promise<string> {
  const trimmed = note.trim();
  const word = READER_NOTE.exec(trimmed)?.[1];
  if (word !== undefined) {
    const body = trimmed.slice(word.length);
    return `${word.toLowerCase()}\n\n${await wrapped(body, printWidth)}`;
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

/** The option that says whether a deck's notes and its comments for
 *  readers are wrapped (docs/talks.md, "Add a deck file"). */
const WRAP_OPTION = "commentProseWrap";
const WRAP = "always";
const PRESERVE = "preserve";

export const options: SupportOptions = {
  [WRAP_OPTION]: {
    type: "choice",
    category: "Slidev",
    default: WRAP,
    description:
      "Wrap a slide's speaker notes, article text and handout text at the print width, whatever proseWrap says for the rest of the slide.",
    choices: [
      { value: WRAP, description: "Wrap them at the print width." },
      { value: PRESERVE, description: "Keep their lines as written." },
    ],
  },
};

/** prettier-plugin-slidev's tree of a deck, as its printer reads it, from
 *  what Slidev's parser gives: the plugin's own parse, after the parser. */
function slidevTree(parsed: unknown): unknown {
  const raw = isRecord(parsed) ? parsed["raw"] : undefined;
  const slides = isRecord(parsed) ? parsed["slides"] : undefined;
  if (typeof raw !== "string" || !Array.isArray(slides)) {
    throw new Error("Slidev's parser gave no deck");
  }
  return {
    type: "markdown",
    raw,
    slides: slides.map((slide: unknown, index) => {
      if (!isRecord(slide)) throw new Error("Slidev's parser gave no slide");
      return { type: "slide", info: { ...slide, isFirstSlide: index === 0 } };
    }),
  };
}

/** `parser`, prettier-plugin-slidev's, but it reads the deck with the Slidev
 *  parser of the talk that holds it, as Slidev does (`slidevParserFor`).
 *  The plugin brings an old Slidev parser of its own, which reads a line of
 *  a comment that starts with `---` as the end of the slide, and one that
 *  starts with ``` as the start of code: the next format drops text. */
function withTalkParser(parser: Parser<unknown>): Parser<unknown> {
  return {
    ...parser,
    async parse(text: string, formatOptions: ParserOptions<unknown>) {
      // Prettier's types say a string, but a format of text has no path
      const filepath = formatOptions.filepath as string | undefined;
      if (filepath === undefined) {
        throw new Error(
          "prettier-slidev reads a deck with its talk's Slidev parser, so it needs the deck's path",
        );
      }
      const slidev = await slidevParserFor(filepath);
      return slidevTree(slidev.parseSync(text, filepath));
    },
  };
}

/** `parser`, but its slides' notes and comments for readers are wrapped,
 *  unless `WRAP_OPTION` is `PRESERVE`. */
function wrappingComments(parser: Parser<unknown>): Parser<unknown> {
  return {
    ...parser,
    async parse(text: string, formatOptions: ParserOptions<unknown>) {
      const tree: unknown = await parser.parse(text, formatOptions);
      // a plugin's own option, which Prettier's types do not list
      const wrap = (formatOptions as unknown as Record<string, unknown>)[
        WRAP_OPTION
      ];
      if (wrap === PRESERVE) return tree;
      const { printWidth } = formatOptions;
      await Promise.all(
        slideInfos(tree).map(async (info) => {
          const content = await withReaderTextWrapped(info.content, printWidth);
          const note =
            info.note === undefined
              ? undefined
              : await noteWrapped(info.note, printWidth);
          info.content = content;
          if (note !== undefined) info.note = note;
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
  slidev: refusingStarsInMath(wrappingComments(withTalkParser(slidevParser))),
};
