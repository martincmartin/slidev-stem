// The article as Markdown, on standard output: `pnpm article:text`, all of
// it; `pnpm article:text --part 2`, one of its pages; or
// `pnpm article:text --section "hour hand"`, one slide's section (or
// `--section "hunt for"`, a unique start of its title)
// (`--list-sections` lists their titles); or
// `pnpm article:text --through "balance wheel"`, its part's page up to and
// including that section; or both, `--section "hour hand" --through
// "balance wheel"`, the sections from one through the other. `--copy`: on the clipboard, not standard
// output, as an editor copies text: HTML, RTF and plain text with no
// Markdown marks, so that a paste has headings as headings and
// `_italics_` as italics (macOS only).
// `--authored`: only the text that slides.md holds and a reader reads, with
// no words that the export adds (a figure's steps and controls, "Aside:"),
// no alt text and no credits, for an AI-text detector. `--count`: the words of each part, and the time to read them, with and
// without the asides. `--help`: the options. For a reader that takes text,
// such as a chatbot asked for feedback (docs/article.md, "Export the text").
// It reads slides.md as the tests do: no build and no browser.

import { execFileSync } from "node:child_process";
import { parseArgs } from "node:util";
import {
  MARKDOWN,
  articleCommentText,
  parseArticleText,
} from "../addons/article/comment.ts";
import type { ArticleTextPart } from "../addons/article/comment.ts";
import {
  articlePages,
  pageInput,
  pagePlan,
  slideInput,
} from "../addons/article/plan.ts";
import type {
  ArticlePage,
  FigureBlock,
  PageBlock,
  PageSlide,
  RenderedBlock,
  RenderedPart,
  SlideInput,
} from "../addons/article/plan.ts";
import { renderedPart } from "../addons/article/render.ts";
import {
  articleMarkdown,
  pageWords,
  READING_WORDS_PER_MINUTE,
  SPEAKING_WORDS_PER_MINUTE,
} from "../addons/article/text.ts";
import type { ArticleWords, PageWords } from "../addons/article/text.ts";
import {
  ACTION_WORDS,
  BUTTON_WORDS,
  speedUpWords,
  defaultFigures,
  stepSettings,
  pictureKey,
  SLIDER_WORDS,
} from "./article.ts";
import { deckSlides } from "./deck.ts";
import type { DeckSlide } from "./deck.ts";
import { makeGlobe } from "../globe/model.ts";
import { makeArt } from "./art.ts";
import type { Watch } from "./generate.ts";

/** The slides that the page shows: Slidev leaves the hidden ones out. */
export function shownSlides(slides: readonly DeckSlide[]): DeckSlide[] {
  return slides.filter((slide) => slide.frontmatter["hide"] !== true);
}

/** What to export: the whole article, as one page; a part's page (`number`,
 *  from 1); or the sections from `first` through `last`, as the whole
 *  article has them, also across parts. With no `first`, they start where
 *  `last`'s part's page starts, and have nothing from another part. A
 *  section is found by its title in the article or on the slide, in any
 *  case, or by a unique start of it (`sectionSlide`). One section is
 *  `first` and `last` the same. */
export type ArticleExtract =
  | { readonly kind: "all" }
  | { readonly kind: "part"; readonly number: number }
  | {
      readonly kind: "sections";
      readonly first: string | null;
      readonly last: string;
    };

const WHOLE_ARTICLE: ArticleExtract = { kind: "all" };

/** The article's page for `extract`, as the page plans it, with its text in
 *  Markdown. A figure's `slide` is its slide's place in `shownSlides`, from
 *  1. Throws if the article has no such part, if not exactly one of its
 *  slides has a section's title, or if `last` comes before `first`. */
export function markdownPage(
  slides: readonly DeckSlide[],
  watch: Watch,
  extract: ArticleExtract = WHOLE_ARTICLE,
): PageBlock[] {
  const inputs = slideInputs(slides, watch);
  switch (extract.kind) {
    case "all":
      return pagePlan(inputs);
    case "part":
      return pageSlidesPlan(partOf(inputs, extract.number).slides);
    case "sections": {
      const last = sectionSlide(slides, inputs, extract.last);
      if (extract.first === null) {
        for (const page of articlePages(inputs)) {
          // the cover's title on a later page is not the cover's section
          const end = page.slides.findIndex(
            ({ slide, titleOnly }) => slide === last && !titleOnly,
          );
          if (end >= 0) return pageSlidesPlan(page.slides.slice(0, end + 1));
        }
        // sectionSlide finds only a slide that is in the article
        throw new Error(`no page has the section "${extract.last}"`);
      }
      const first = sectionSlide(slides, inputs, extract.first);
      const article = inputs.filter((input) => !input.hidden);
      const start = article.indexOf(first);
      const end = article.indexOf(last);
      if (end < start) {
        throw new Error(
          `the section "${extract.last}" comes before "${extract.first}"`,
        );
      }
      return pagePlan(article.slice(start, end + 1));
    }
  }
}

/** Part `number`'s page (from 1). Throws if the article has no such part. */
function partOf(
  inputs: readonly SlideInput[],
  number: number,
): ArticlePage<SlideInput> {
  const page = articlePages(inputs)[number - 1];
  if (!page) throw new Error(`the article has no part ${String(number)}`);
  return page;
}

/** Part `number`'s page (from 1) as the article page and the post have it:
 *  its text in HTML, and a figure's alt text as plain text. Throws if the
 *  article has no such part. */
export function htmlPartPage(
  slides: readonly DeckSlide[],
  watch: Watch,
  number: number,
): PageBlock[] {
  return pageSlidesPlan(
    partOf(slideInputs(slides, watch, renderedPart), number).slides,
  );
}

/** Each part's page, as `htmlPartPage` gives one. */
export function htmlPartPages(
  slides: readonly DeckSlide[],
  watch: Watch,
): PageBlock[][] {
  return articlePages(slideInputs(slides, watch, renderedPart)).map((page) =>
    pageSlidesPlan(page.slides),
  );
}

/** The section slide that starts part `number` (from 1), with its
 *  `articleDocumentTitle` and `articleDescription`; `null` for a talk with
 *  no section. Throws if the article has no such part. */
export function partSection(
  slides: readonly DeckSlide[],
  watch: Watch,
  number: number,
): SlideInput | null {
  return partOf(slideInputs(slides, watch), number).section;
}

/** Each part's post on the blog (its section's `articlePost`), or `null`
 *  for a part that is not published, in order. */
export function partPosts(
  slides: readonly DeckSlide[],
  watch: Watch,
): (string | null)[] {
  return articlePages(slideInputs(slides, watch)).map(
    (page) => page.section?.post ?? null,
  );
}

/** The plan of a page's slides, as the page plans them. */
function pageSlidesPlan(
  pageSlides: readonly PageSlide<SlideInput>[],
): PageBlock[] {
  return pagePlan(
    pageSlides.map(({ slide, titleOnly }) => pageInput(slide, titleOnly)),
  );
}

/** A slide in the article, with its titles: `--section` takes either. */
export interface ArticleSection {
  readonly input: SlideInput;
  /** Its title on the slide, if it has one. */
  readonly slideTitle: string | null;
}

/** The slides in the article, in order. `inputs` are `slideInputs(slides)`. */
function sectionsOf(
  slides: readonly DeckSlide[],
  inputs: readonly SlideInput[],
): ArticleSection[] {
  const shown = shownSlides(slides);
  return inputs
    .filter((input) => !input.hidden)
    .map((input) => ({
      input,
      // an empty title is none
      slideTitle: (shown[input.no - 1]?.title ?? "") || null,
    }));
}

/** The slides in the article, in order, with their titles. */
export function articleSections(
  slides: readonly DeckSlide[],
  watch: Watch,
): ArticleSection[] {
  return sectionsOf(slides, slideInputs(slides, watch));
}

/** A section's titles, as a line: its title in the article, and its title
 *  on the slide if that differs; or, for a slide with no title in the
 *  article, its title on the slide and that it has no heading. */
function sectionLine({ input, slideTitle }: ArticleSection): string {
  if (input.title === null && slideTitle) {
    return `${slideTitle} (no heading in the article)`;
  }
  const title = input.title ?? `(slide ${String(input.no)})`;
  return slideTitle && slideTitle !== input.title
    ? `${title} (on the slide: ${slideTitle})`
    : title;
}

/** The fewest characters of a title's start that `--section` and
 *  `--through` take for the whole title: fewer could match a title by
 *  chance ("a" for "Age of Sail"). */
export const TITLE_PREFIX_LENGTH = 4;

/** The one slide in the article whose title in the article or on the slide
 *  is `title`, in any case; else, if `title` has at least
 *  `TITLE_PREFIX_LENGTH` characters, the one slide with a title that starts
 *  with it. So a title wins over a longer title that it starts. `inputs` are
 *  `slideInputs(slides)`. Throws, with the titles that match or else the
 *  article's titles, if no slide matches, or more than one. */
function sectionSlide(
  slides: readonly DeckSlide[],
  inputs: readonly SlideInput[],
  title: string,
): SlideInput {
  const key = (text: string): string => text.trim().toLowerCase();
  const wanted = key(title);
  const sections = sectionsOf(slides, inputs);
  const matching = (test: (text: string) => boolean): ArticleSection[] =>
    sections.filter(({ input, slideTitle }) =>
      [input.title, slideTitle].some((text) => text && test(key(text))),
    );
  const exact = matching((text) => text === wanted);
  const matches =
    exact.length > 0 || wanted.length < TITLE_PREFIX_LENGTH
      ? exact
      : matching((text) => text.startsWith(wanted));
  const [match] = matches;
  if (match && matches.length === 1) return match.input;
  const titles = (list: readonly ArticleSection[]): string =>
    list.map((section) => `  ${sectionLine(section)}`).join("\n");
  if (matches.length > 1) {
    throw new Error(
      exact.length > 1
        ? `more than one slide has the title "${title}":\n${titles(matches)}`
        : `more than one slide has a title that starts with "${title}":\n${titles(matches)}`,
    );
  }
  const start =
    wanted.length < TITLE_PREFIX_LENGTH
      ? `, and a title's start needs ${String(TITLE_PREFIX_LENGTH)} characters`
      : ", or one that starts with it";
  throw new Error(
    `no slide in the article has the title "${title}"${start}; its titles:\n${titles(sections)}`,
  );
}

/** A part of a slide's article text with its text in Markdown, as the text
 *  export writes it. */
function markdownPart(part: ArticleTextPart): RenderedPart {
  return {
    ...part,
    blocks: part.blocks.map((block): RenderedBlock =>
      block.kind === "figure" ||
      block.kind === "quote" ||
      block.kind === "endcaptions"
        ? block
        : { ...block, text: block.markdown },
    ),
  };
}

/** The shown slides as the page reads them, with their text in Markdown,
 *  or in HTML with `render` (`renderedPart`, as the page has it). */
function slideInputs(
  slides: readonly DeckSlide[],
  watch: Watch,
  render: (part: ArticleTextPart) => RenderedPart = markdownPart,
): SlideInput[] {
  return shownSlides(slides).map((slide, index) => {
    const text = articleCommentText(slide.content);
    const parts = text === null ? null : parseArticleText(text).map(render);
    return slideInput(
      {
        no: index + 1,
        title: slide.title || null,
        frontmatter: slide.frontmatter,
        parts,
      },
      {
        defaultFigures: (frontmatter, total) =>
          defaultFigures(watch, frontmatter, total),
        pictureKey,
      },
    );
  });
}

/** The article as Markdown: the page for `extract` (`markdownPage`), in
 *  `words` (`ArticleWords`). A figure's controls are its slider and its
 *  buttons, at any of its steps, in their own words. */
export function articleText(
  slides: readonly DeckSlide[],
  watch: Watch,
  extract: ArticleExtract = WHOLE_ARTICLE,
  words: ArticleWords["kind"] = "described",
): string {
  const shown = shownSlides(slides);
  const controlsOf = (figure: FigureBlock): string[] => {
    const frontmatter = shown[figure.slide - 1]?.frontmatter ?? {};
    const phrases = new Set<string>();
    for (const clicks of figure.steps) {
      const { slider, button, action, speedUp } = stepSettings(
        frontmatter,
        figure.steps,
        clicks,
      );
      if (slider) {
        const words = SLIDER_WORDS[slider];
        phrases.add(
          `a slider, "${words.label}", from "${words.start}" to "${words.end}"`,
        );
      }
      for (const words of [
        ...(button ? [BUTTON_WORDS[button]] : []),
        ...(speedUp ? [speedUpWords(speedUp)] : []),
      ]) {
        phrases.add(
          `a button, "${words.label}"; a second press: "${words.undo}"`,
        );
      }
      if (action) phrases.add(`a button, "${ACTION_WORDS[action].label}"`);
    }
    return [...phrases];
  };
  return articleMarkdown(
    markdownPage(slides, watch, extract),
    words === "authored"
      ? { kind: "authored" }
      : { kind: "described", controlsOf },
  );
}

/** `markdown` as an HTML document, rendered as the page renders the
 *  article text (`MARKDOWN`). */
export function articleHtml(markdown: string): string {
  // textutil reads an HTML file with no charset as Latin-1
  return `<!DOCTYPE html>\n<meta charset="utf-8">\n${MARKDOWN.render(markdown)}`;
}

/** The output of the macOS tool `command`, given `input`. Throws if there
 *  is no such tool (not macOS). */
function macTool(
  command: string,
  args: readonly string[],
  input: string,
): string {
  try {
    return execFileSync(command, args, { input, encoding: "utf8" });
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "ENOENT") {
      throw new Error(`--copy needs macOS's ${command}`, { cause: error });
    }
    throw error;
  }
}

/** `html` converted by macOS's textutil to RTF or plain text. */
function converted(html: string, to: "rtf" | "txt"): string {
  return macTool(
    "textutil",
    ["-stdin", "-format", "html", "-convert", to, "-stdout"],
    html,
  );
}

/** macOS's clipboard: the pasteboard that a copy writes to. */
export const CLIPBOARD = "Apple CFPasteboard general";

/** JavaScript for Automation (`osascript -l JavaScript`): puts each type's
 *  text from a JSON object on standard input on the pasteboard that the
 *  first argument names, in place of what it held. */
const PUT_ON_PASTEBOARD = `
ObjC.import("AppKit");
function run(argv) {
  const input = $.NSFileHandle.fileHandleWithStandardInput.readDataToEndOfFile;
  const types = JSON.parse(
    $.NSString.alloc.initWithDataEncoding(input, $.NSUTF8StringEncoding).js,
  );
  const pasteboard = $.NSPasteboard.pasteboardWithName(argv[0]);
  pasteboard.clearContents;
  for (const type of Object.keys(types)) {
    const data = $(types[type]).dataUsingEncoding($.NSUTF8StringEncoding);
    if (!pasteboard.setDataForType(data, type)) {
      throw new Error("the pasteboard did not take " + type);
    }
  }
}`;

/** Puts `markdown` on `pasteboard` as an editor's copy does: as HTML
 *  (`articleHtml`), as RTF, and as plain text with no Markdown marks. An
 *  editor that shows formatting, such as TextEdit or a web page's, takes
 *  the HTML or the RTF, and a box for plain text takes the text. Not
 *  `pbcopy`: from RTF, it stores only the RTF, and a box for plain text
 *  pastes nothing. */
export function copyRich(markdown: string, pasteboard = CLIPBOARD): void {
  const html = articleHtml(markdown);
  const types = {
    "public.html": html,
    "public.rtf": converted(html, "rtf"),
    "public.utf8-plain-text": converted(html, "txt"),
  };
  macTool(
    "osascript",
    ["-l", "JavaScript", "-e", PUT_ON_PASTEBOARD, pasteboard],
    JSON.stringify(types),
  );
}

/** The words that a reader reads (`pageWords`) of each page that
 *  `extract` covers, in order, each with a row name and its title: every
 *  part's page for the whole article; else the one part, or the
 *  sections. */
export function articleWords(
  slides: readonly DeckSlide[],
  watch: Watch,
  extract: ArticleExtract = WHOLE_ARTICLE,
): CountedPage[] {
  const counted = (name: string, page: readonly PageBlock[]): CountedPage => {
    const heading = page.find(
      (block) =>
        block.kind === "title" ||
        block.kind === "part" ||
        block.kind === "heading",
    );
    return {
      name,
      title:
        heading?.kind === "title" ||
        heading?.kind === "part" ||
        heading?.kind === "heading"
          ? heading.text
          : "",
      words: pageWords(page),
    };
  };
  const part = (number: number): CountedPage =>
    counted(
      `Part ${String(number)}`,
      markdownPage(slides, watch, { kind: "part", number }),
    );
  switch (extract.kind) {
    case "all": {
      const parts = articlePages(slideInputs(slides, watch)).length;
      return Array.from({ length: parts }, (_, index) => part(index + 1));
    }
    case "part":
      return [part(extract.number)];
    case "sections":
      return [counted("Sections", markdownPage(slides, watch, extract))];
  }
}

/** A row of the word table: a page's words, with its name and title. */
interface CountedPage {
  readonly name: string;
  readonly title: string;
  readonly words: PageWords;
}

/** `articleWords` as a table: words and minutes to read them, without and
 *  with the asides, and minutes to say them without the asides, a row for
 *  each page, and one for all if there is more than one. */
function wordTable(pages: readonly CountedPage[]): string {
  const number = new Intl.NumberFormat("en-US");
  const minutes = (words: number): string =>
    `${String(Math.round(words / READING_WORDS_PER_MINUTE))} min`;
  const { slow, fast } = SPEAKING_WORDS_PER_MINUTE;
  const speaking = (words: number): string =>
    `${String(Math.round(words / fast))}–${String(Math.round(words / slow))} min`;
  const row = (name: string, words: PageWords, title: string): string[] => {
    const all = words.body + words.asides;
    return [
      name,
      number.format(words.body),
      minutes(words.body),
      number.format(all),
      minutes(all),
      speaking(words.body),
      title,
    ];
  };
  const total = pages.reduce(
    (sum, { words }) => ({
      body: sum.body + words.body,
      asides: sum.asides + words.asides,
    }),
    { body: 0, asides: 0 },
  );
  const rows = [
    ["", "Words", "Reading", "With asides", "Reading", "Speaking", ""],
    ...pages.map(({ name, title, words }) => row(name, words, title)),
    ...(pages.length > 1 ? [row("All", total, "")] : []),
  ];
  const widths = rows[0]?.map((_, column) =>
    Math.max(...rows.map((cells) => (cells[column] ?? "").length)),
  );
  const lines = rows.map((cells) =>
    cells
      .map((cell, column) => {
        const width = widths?.[column] ?? 0;
        // the name and the title go left; the numbers right
        return column === 0 || column === cells.length - 1
          ? cell.padEnd(width)
          : cell.padStart(width);
      })
      .join("  ")
      .trimEnd(),
  );
  return [
    lines.join("\n"),
    "",
    `Reading: at ${String(READING_WORDS_PER_MINUTE)} words a minute. Speaking: the words without the asides, at ${String(slow)} to ${String(fast)} words a minute; the article text is close to what the talk says, but a rehearsal with a clock gives the real time.`,
    "Not counted: the figures' alt text, their controls and the photo credits.",
    "",
  ].join("\n");
}

const USAGE = `usage: pnpm article:text [--part N | [--section TITLE] [--through TITLE]]
                         [--count | [--copy] [--authored]]
       pnpm article:text --list-sections
       pnpm article:text --help`;

const HELP = `${USAGE}

The article as Markdown, on standard output or on the clipboard as rich
text (--copy), from slides.md (docs/article.md, "Export the text").

  --part N           one part's page, from 1
  --section TITLE    one slide's section, by its title in the article or
                     on the slide, in any case, or by the title's start
                     if only one title starts so, from ${String(TITLE_PREFIX_LENGTH)} characters
  --through TITLE    that section's part, from its start up to and
                     including the section
  --section TITLE --through TITLE
                     the sections from the first through the second,
                     also across parts
  --list-sections    the titles that --section and --through take
  --count            the words, and the time to read them and to say them
  --copy             on the clipboard, not standard output, as rich text
                     (HTML and RTF) and as plain text with no Markdown
                     marks: a paste has headings, italics and links
                     (macOS only)
  --authored         only the text that slides.md holds and a reader reads:
                     no alt text, no credits, no figure's steps or
                     controls, and no labels ("Aside:", "Caption, step
                     2:"); for an AI-text detector
  --help             this help
`;

/** What the command line asks for, or why its arguments are wrong. */
type Request =
  | { readonly kind: "help" }
  | { readonly kind: "list sections" }
  | {
      readonly kind: "text";
      readonly extract: ArticleExtract;
      readonly words: ArticleWords["kind"];
    }
  | {
      readonly kind: "copy";
      readonly extract: ArticleExtract;
      readonly words: ArticleWords["kind"];
    }
  | { readonly kind: "count"; readonly extract: ArticleExtract }
  | { readonly kind: "wrong"; readonly reason: string };

function request(argv: readonly string[]): Request {
  let parsed;
  try {
    parsed = parseArgs({
      args: [...argv],
      options: {
        part: { type: "string" },
        section: { type: "string" },
        through: { type: "string" },
        count: { type: "boolean" },
        copy: { type: "boolean" },
        authored: { type: "boolean" },
        "list-sections": { type: "boolean" },
        help: { type: "boolean" },
      },
      allowPositionals: true,
    });
  } catch (error) {
    // an unknown option, or an option without its value
    return {
      kind: "wrong",
      reason: error instanceof Error ? error.message : String(error),
    };
  }
  const { values, positionals } = parsed;
  if (values.help === true) return { kind: "help" };
  if (positionals.length > 0) {
    return { kind: "wrong", reason: `unexpected: ${positionals.join(" ")}` };
  }
  if (values["list-sections"] === true) {
    return argv.length === 1
      ? { kind: "list sections" }
      : { kind: "wrong", reason: "--list-sections takes no other option" };
  }
  if (
    values.part !== undefined &&
    (values.section !== undefined || values.through !== undefined)
  ) {
    return {
      kind: "wrong",
      reason: "give --part, or --section and --through, not both",
    };
  }
  if (values.count === true && values.copy === true) {
    return { kind: "wrong", reason: "give --count or --copy, not both" };
  }
  if (values.count === true && values.authored === true) {
    // the word count already counts no word that the export adds
    return { kind: "wrong", reason: "give --count or --authored, not both" };
  }
  let extract: ArticleExtract = WHOLE_ARTICLE;
  if (values.section?.trim() === "") {
    return { kind: "wrong", reason: "--section needs a title" };
  }
  if (values.through?.trim() === "") {
    return { kind: "wrong", reason: "--through needs a title" };
  }
  const last = values.through ?? values.section;
  if (last !== undefined) {
    extract = { kind: "sections", first: values.section ?? null, last };
  }
  if (values.part !== undefined) {
    const number = Number(values.part);
    if (!Number.isInteger(number) || number < 1) {
      return { kind: "wrong", reason: "--part needs a number from 1" };
    }
    extract = { kind: "part", number };
  }
  const words = values.authored === true ? "authored" : "described";
  if (values.count === true) return { kind: "count", extract };
  if (values.copy === true) return { kind: "copy", extract, words };
  return { kind: "text", extract, words };
}

/** The output for `asked`, which is not wrong and not help; nothing for
 *  `--copy`, which puts the text on the clipboard. Throws if the article
 *  has no such part or section. */
async function output(
  asked: Exclude<Request, { kind: "help" } | { kind: "wrong" }>,
): Promise<string> {
  const slides = await deckSlides();
  const watch = makeArt(makeGlobe).art;
  switch (asked.kind) {
    case "list sections":
      return articleSections(slides, watch)
        .map((section) => `${sectionLine(section)}\n`)
        .join("");
    case "count":
      return wordTable(articleWords(slides, watch, asked.extract));
    case "text":
      return articleText(slides, watch, asked.extract, asked.words);
    case "copy":
      copyRich(articleText(slides, watch, asked.extract, asked.words));
      return "";
  }
}

if (import.meta.main) {
  const asked = request(process.argv.slice(2));
  if (asked.kind === "help") {
    process.stdout.write(HELP);
  } else if (asked.kind === "wrong") {
    console.error(`${asked.reason}\n${USAGE}\n(--help for more)`);
    process.exitCode = 2;
  } else {
    try {
      process.stdout.write(await output(asked));
    } catch (error) {
      // a part or a section that the article does not have, or not macOS
      // for --copy
      console.error(error instanceof Error ? error.message : error);
      process.exitCode = 1;
    }
  }
}
