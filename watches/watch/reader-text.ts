// The talk's text for readers, from slides.md, as Markdown on standard output:
// the article's (`pnpm article:text`) or the handout's (`pnpm handout:text`).
// All of it, a part (`--part 2`), or some slides, by their titles (`--section`,
// `--through`; `--list-sections` lists the titles). `--copy`: on the clipboard,
// not standard output, as an editor copies text: HTML, RTF and plain text with
// no Markdown marks, so that a paste has headings as headings and `_italics_`
// as italics (macOS only). `--authored`: only the prose that slides.md holds
// and a reader reads, for an AI-text detector. `--count`: its words, and the
// time to read them. `--help`: the options. For a reader that takes text, such
// as a chatbot asked for feedback (docs/article.md and docs/handout.md, "Export
// the text"). It reads slides.md as the tests do: no build and no browser. Only
// what the handout's export says of the slides needs both (`--no-slides`: not
// that; `--missing`: the drawings that it cannot describe).
//
// What each text holds is in article-text.ts and handout-text.ts.

import { execFileSync } from "node:child_process";
import { parseArgs } from "node:util";
import { MARKDOWN } from "../addons/article/comment.ts";
import {
  READING_WORDS_PER_MINUTE,
  SPEAKING_WORDS_PER_MINUTE,
} from "../addons/article/text.ts";
import type { PageWords } from "../addons/article/text.ts";
import { makeGlobe } from "../globe/model.ts";
import { makeArt } from "./art.ts";
import {
  articleSections,
  articleText,
  articleWords,
  figureDescriptions,
} from "./article-text.ts";
import { deckSlides } from "./deck.ts";
import type { DeckSlide } from "./deck.ts";
import {
  handoutSections,
  handoutSlideNumbers,
  handoutText,
  handoutWords,
  undescribedPages,
} from "./handout-text.ts";
import type { HandoutSteps, SlideViews } from "./handout-text.ts";
import { seenSlides } from "./seen-slides.ts";
import { TITLE_PREFIX_LENGTH, WHOLE_TEXT } from "./text-extract.ts";
import type {
  CountedText,
  TextExtract,
  TextSection,
  TextWords,
} from "./text-extract.ts";

/** One of the talk's texts, read from its slides. */
interface ReaderText {
  readonly sections: () => readonly TextSection[];
  readonly text: (extract: TextExtract, words: TextWords) => string;
  readonly words: (extract: TextExtract) => readonly CountedText[];
  /** For a text that does not say itself what the slides show; else
   *  `null`. */
  readonly withSlides: {
    /** The text, with what the slides show at each of the steps. */
    readonly text: (
      extract: TextExtract,
      steps: HandoutSteps,
    ) => Promise<string>;
    /** The slides, a line for each, with a drawing that has no
     *  description. */
    readonly missing: (extract: TextExtract) => Promise<readonly string[]>;
  } | null;
}

/** A column of the word table. */
interface Column {
  readonly heading: string;
  readonly cell: (words: PageWords) => string;
}

const NUMBER = new Intl.NumberFormat("en-US");
const minutes = (words: number): string =>
  `${String(Math.round(words / READING_WORDS_PER_MINUTE))} min`;

const WORDS: Column = {
  heading: "Words",
  cell: ({ body }) => NUMBER.format(body),
};
const READING: Column = {
  heading: "Reading",
  cell: ({ body }) => minutes(body),
};
const WORDS_WITH_ASIDES: Column = {
  heading: "With asides",
  cell: ({ body, asides }) => NUMBER.format(body + asides),
};
const READING_WITH_ASIDES: Column = {
  heading: "Reading",
  cell: ({ body, asides }) => minutes(body + asides),
};
const SPEAKING: Column = {
  heading: "Speaking",
  cell: ({ body }) => {
    const { slow, fast } = SPEAKING_WORDS_PER_MINUTE;
    return `${String(Math.round(body / fast))}–${String(Math.round(body / slow))} min`;
  },
};

/** One of the talk's texts for readers, as the command names it and
 *  describes it. */
interface ReaderDocument {
  readonly read: (slides: readonly DeckSlide[]) => ReaderText;
  /** The word table's columns, after the row's name, and the notes under
   *  it. */
  readonly columns: readonly Column[];
  readonly notes: readonly string[];
  /** Whether it takes `--live`, `--no-slides` and `--missing`
   *  (`ReaderText.withSlides`). */
  readonly slidesOptions: boolean;
  /** What `--help` says of the text and of its options that differ. */
  readonly help: {
    readonly doc: string;
    readonly section: string;
    readonly count: string;
    readonly authored: string;
  };
}

const ARTICLE: ReaderDocument = {
  read: (slides) => {
    const watch = makeArt(makeGlobe).art;
    return {
      sections: () => articleSections(slides, watch),
      text: (extract, words) => articleText(slides, watch, extract, words),
      words: (extract) => articleWords(slides, watch, extract),
      withSlides: null,
    };
  },
  slidesOptions: false,
  columns: [WORDS, READING, WORDS_WITH_ASIDES, READING_WITH_ASIDES, SPEAKING],
  notes: [
    `Reading: at ${String(READING_WORDS_PER_MINUTE)} words a minute. Speaking: the words without the asides, at ${String(SPEAKING_WORDS_PER_MINUTE.slow)} to ${String(SPEAKING_WORDS_PER_MINUTE.fast)} words a minute; the article text is close to what the talk says, but a rehearsal with a clock gives the real time.`,
    "Not counted: the figures' alt text, their controls and the photo credits.",
  ],
  help: {
    doc: "docs/article.md",
    section: `  --section TITLE    one slide's section, by its title in the article or
                     on the slide, in any case, or by the title's start
                     if only one title starts so, from ${String(TITLE_PREFIX_LENGTH)} characters`,
    count: `  --count            the words, and the time to read them and to say them`,
    authored: `  --authored         only the text that slides.md holds and a reader reads:
                     no alt text, no credits, no figure's steps or
                     controls, and no labels ("Aside:", "Caption, step
                     2:"); for an AI-text detector`,
  },
};

/** What the slides of the handout that `extract` covers show. */
async function slideViews(
  slides: readonly DeckSlide[],
  extract: TextExtract,
): Promise<SlideViews> {
  return {
    seen: await seenSlides(handoutSlideNumbers(slides, extract)),
    described: figureDescriptions(slides, makeArt(makeGlobe).art),
  };
}

const HANDOUT: ReaderDocument = {
  read: (slides) => ({
    sections: () => handoutSections(slides),
    text: (extract, words) => handoutText(slides, extract, words),
    words: (extract) => handoutWords(slides, extract),
    withSlides: {
      text: async (extract, steps) =>
        handoutText(
          slides,
          extract,
          "described",
          await slideViews(slides, extract),
          steps,
        ),
      missing: async (extract) =>
        undescribedPages(slides, extract, await slideViews(slides, extract)),
    },
  }),
  slidesOptions: true,
  columns: [WORDS, READING],
  notes: [
    `Reading: at ${String(READING_WORDS_PER_MINUTE)} words a minute.`,
    "Not counted: the slides' own words, apart from their titles; the numbered lists of sources, and the marks that point to them; the photos' captions.",
  ],
  help: {
    doc: "docs/handout.md",
    section: `  --section TITLE    one slide's text, by the slide's title, in any case, or
                     by the title's start if only one title starts so,
                     from ${String(TITLE_PREFIX_LENGTH)} characters`,
    count: `  --count            the words, and the time to read them`,
    authored: `  --authored         only the titles and the prose: no lists of sources
                     and no marks that point to them, and no captions;
                     for an AI-text detector`,
  },
};

/** The texts, by the word that the command takes. */
const DOCUMENTS: ReadonlyMap<string, ReaderDocument> = new Map([
  ["article", ARTICLE],
  ["handout", HANDOUT],
]);

/** `markdown` as an HTML document, rendered as the article's page
 *  renders its text (`MARKDOWN`). The handout has the same renderer. */
export function readerHtml(markdown: string): string {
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
 *  (`readerHtml`), as RTF, and as plain text with no Markdown marks. An
 *  editor that shows formatting, such as TextEdit or a web page's, takes
 *  the HTML or the RTF, and a box for plain text takes the text. Not
 *  `pbcopy`: from RTF, it stores only the RTF, and a box for plain text
 *  pastes nothing. */
export function copyRich(markdown: string, pasteboard = CLIPBOARD): void {
  const html = readerHtml(markdown);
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

/** `texts` as a table of `columns`: a row for each text, and one for all if
 *  there is more than one; then `notes`. */
function wordTable(
  texts: readonly CountedText[],
  { columns, notes }: ReaderDocument,
): string {
  const row = ({ name, title, words }: CountedText): string[] => [
    name,
    ...columns.map(({ cell }) => cell(words)),
    title,
  ];
  const total = texts.reduce(
    (sum, { words }) => ({
      body: sum.body + words.body,
      asides: sum.asides + words.asides,
    }),
    { body: 0, asides: 0 },
  );
  const rows = [
    ["", ...columns.map(({ heading }) => heading), ""],
    ...texts.map(row),
    ...(texts.length > 1
      ? [row({ name: "All", title: "", words: total })]
      : []),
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
  return [lines.join("\n"), "", ...notes, ""].join("\n");
}

/** The usage of the command for `document`, the text called `name`. */
const usage = (name: string, { slidesOptions }: ReaderDocument): string =>
  `usage: pnpm ${name}:text [--part N | [--section TITLE] [--through TITLE]]
                         ${slidesOptions ? "[--count | --missing | [--copy] [--authored | --live | --no-slides]]" : "[--count | [--copy] [--authored]]"}
       pnpm ${name}:text --list-sections
       pnpm ${name}:text --help`;

/** The help of the options for what the slides show. */
const SLIDES_HELP = `  --live             what the slide shows at each click, as the live handout
                     steps through them, not on each page of the PDF
  --no-slides        without what each slide shows ([Slide: ...],
                     [Slide changes: ...]): at once, with no build and no
                     browser
  --missing          the slides with a drawing that has no description,
                     and the clicks of the pages
`;

/** The help of the command for `document`, the text called `name`. */
const helpText = (name: string, document: ReaderDocument): string => {
  const { help, slidesOptions } = document;
  return `${usage(name, document)}

The ${name} as Markdown, on standard output or on the clipboard as rich
text (--copy), from slides.md (${help.doc}, "Export the text").

  --part N           one part, from 1
${help.section}
  --through TITLE    that section's part, from its start up to and
                     including the section
  --section TITLE --through TITLE
                     the sections from the first through the second,
                     also across parts
  --list-sections    the titles that --section and --through take
${help.count}
  --copy             on the clipboard, not standard output, as rich text
                     (HTML and RTF) and as plain text with no Markdown
                     marks: a paste has headings, italics and links
                     (macOS only)
${help.authored}
${slidesOptions ? SLIDES_HELP : ""}  --help             this help
`;
};

/** What the options ask for, or why they are wrong. */
type Request =
  | { readonly kind: "help" }
  | { readonly kind: "list sections" }
  | {
      readonly kind: "text" | "copy";
      readonly extract: TextExtract;
      readonly words: TextWords;
      /** With what the slides show at each of these, if the text has that;
       *  `null`: without. */
      readonly slides: HandoutSteps | null;
    }
  | { readonly kind: "count" | "missing"; readonly extract: TextExtract }
  | { readonly kind: "wrong"; readonly reason: string };

/** The request of the options `argv`, for `document`. */
function request(argv: readonly string[], document: ReaderDocument): Request {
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
        live: { type: "boolean" },
        "no-slides": { type: "boolean" },
        missing: { type: "boolean" },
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
  const noSlides = values["no-slides"] === true;
  const live = values.live === true;
  const missing = values.missing === true;
  if ((live || noSlides || missing) && !document.slidesOptions) {
    return {
      kind: "wrong",
      reason: "only the handout has --live, --no-slides and --missing",
    };
  }
  if (
    missing &&
    (values.count ?? values.copy ?? values.authored ?? (live || noSlides))
  ) {
    return { kind: "wrong", reason: "--missing takes only an extract" };
  }
  if (live && (values.count ?? values.authored ?? noSlides)) {
    return {
      kind: "wrong",
      reason:
        "--live is of what the slides show: not with --count, --authored or --no-slides",
    };
  }
  let extract: TextExtract = WHOLE_TEXT;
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
  if (values.count === true) return { kind: "count", extract };
  if (missing) return { kind: "missing", extract };
  const words = values.authored === true ? "authored" : "described";
  return {
    kind: values.copy === true ? "copy" : "text",
    extract,
    words,
    // the authored words are never the slide's
    slides: words === "authored" || noSlides ? null : live ? "clicks" : "pages",
  };
}

/** The output for `asked`, which is not wrong and not help, of `document`;
 *  nothing for `--copy`, which puts the text on the clipboard. Throws if the
 *  text has no such part or section. */
async function output(
  asked: Exclude<Request, { kind: "help" } | { kind: "wrong" }>,
  document: ReaderDocument,
): Promise<string> {
  const text = document.read(await deckSlides());
  switch (asked.kind) {
    case "list sections":
      return text
        .sections()
        .map(({ line }) => `${line}\n`)
        .join("");
    case "count":
      return wordTable(text.words(asked.extract), document);
    case "missing": {
      const lines = (await text.withSlides?.missing(asked.extract)) ?? [];
      return lines.map((line) => `${line}\n`).join("");
    }
    case "text":
    case "copy": {
      const markdown =
        asked.slides && text.withSlides
          ? await text.withSlides.text(asked.extract, asked.slides)
          : text.text(asked.extract, asked.words);
      if (asked.kind === "text") return markdown;
      copyRich(markdown);
      return "";
    }
  }
}

/** Runs the command with `args`: the name of a text, then its options. */
async function main([name = "", ...options]: readonly string[]): Promise<void> {
  const document = DOCUMENTS.get(name);
  if (!document) {
    console.error(
      [...DOCUMENTS].map(([name, each]) => usage(name, each)).join("\n"),
    );
    process.exitCode = 2;
    return;
  }
  const asked = request(options, document);
  if (asked.kind === "help") {
    process.stdout.write(helpText(name, document));
  } else if (asked.kind === "wrong") {
    console.error(
      `${asked.reason}\n${usage(name, document)}\n(--help for more)`,
    );
    process.exitCode = 2;
  } else {
    try {
      process.stdout.write(await output(asked, document));
    } catch (error) {
      // a part or a section that the text does not have, a text with a
      // marker written wrong, or not macOS for --copy
      console.error(error instanceof Error ? error.message : error);
      process.exitCode = 1;
    }
  }
}

if (import.meta.main) await main(process.argv.slice(2));
