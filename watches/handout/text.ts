// The handout text of a slide: for each click, the bullet points that a usual
// deck would show on the slide, for readers of the handout (../docs/handout.md).
// It is a comment before the speaker notes (`<!-- handout ... -->`), so it
// shows neither on the slide nor in the presenter view. `[click]` (or
// `[click:N]`, N clicks) splits it into parts, as in the notes: each part is
// said from its click on. A part is Markdown, usually a list.
//
// Which slides make a part of the talk, and what the column beside a page's
// slide shows, are here too. No Slidev, no DOM and no browser: the tests and
// the PDF tool (pdf.ts) use it.

import { MARKDOWN, clickParts } from "../addons/article/comment.ts";

/** The frontmatter key that holds a slide's handout text on the dev server,
 *  for the handout page (../setup/preparser.ts): the client has no
 *  comments. */
export const TEXT_KEY = "handoutText";
/** The frontmatter key that leaves a slide out of the handout. */
export const HIDDEN_KEY = "handoutHidden";
/** The frontmatter key that makes a slide's column show only its newest
 *  parts: each click's text replaces the last, where the click changes the
 *  slide's picture rather than adding to it. */
export const REPLACES_KEY = "handoutReplaces";

/** A part of a slide's handout text. */
export interface HandoutPart {
  /** The click from which the part is said. */
  readonly clicks: number;
  readonly markdown: string;
}

const HANDOUT_COMMENT = /<!--\s*handout\s*\n([\s\S]*?)-->/i;
/** A bracket that starts with `click` but is not a marker, such as
 *  `[click 2]`: as prose, it would lose its click with no error. */
const NOT_A_MARKER = /\[\s*click\b[^\]\n]*\]?/i;

/** The handout comment's text, or `null` if the slide has none. */
export function handoutCommentText(content: string): string | null {
  return HANDOUT_COMMENT.exec(content)?.[1] ?? null;
}

/** Whether a speaker note is the handout comment: it was the slide's last
 *  comment, so Slidev took it as the note, and the presenter view would show
 *  it. */
export function noteIsHandoutText(note: string): boolean {
  return /^\s*handout\s*\n/i.test(note);
}

/** The parts of a slide's handout text, in order of their clicks. A part
 *  with no text is left out. Throws on a marker written wrong. */
export function parseHandoutText(text: string): HandoutPart[] {
  return clickParts(text).flatMap(({ clicks, text: part }) => {
    const wrong = NOT_A_MARKER.exec(part);
    if (wrong) {
      throw new Error(
        `handout text: not a marker: ${wrong[0]}; the markers are [click] and [click:N]`,
      );
    }
    const markdown = part.trim();
    return markdown === "" ? [] : [{ clicks, markdown }];
  });
}

/** A slide as the handout reads it. */
export interface HandoutSlideInput {
  /** Its number in the talk: Slidev's, which leaves the hidden slides out. */
  readonly no: number;
  readonly title: string;
  readonly frontmatter: Readonly<Record<string, unknown>>;
  /** Its handout comment's text (`handoutCommentText`), or `null` if it has
   *  none. */
  readonly handoutText: string | null;
}

/** `slide` as the handout reads it, from its Markdown (`content`, with its
 *  comments but the last). */
export function handoutInput(
  slide: Omit<HandoutSlideInput, "handoutText"> & { readonly content: string },
): HandoutSlideInput {
  const { no, title, frontmatter, content } = slide;
  return { no, title, frontmatter, handoutText: handoutCommentText(content) };
}

/** `shown` (the talk's shown slides, in order), each with its number in
 *  the talk. */
export function numbered<S>(shown: readonly S[]): (S & { no: number })[] {
  return shown.map((slide, index) => ({ ...slide, no: index + 1 }));
}

/** A slide of the handout and its parts. */
export interface HandoutSlide {
  readonly no: number;
  readonly title: string;
  readonly parts: readonly HandoutPart[];
  /** Whether a click's parts replace the earlier ones in the column
   *  (`handoutReplaces`), rather than add to them. */
  readonly replaces: boolean;
}

/** The index in `slides` of each part's first slide: each section's but
 *  the first, whose part starts at the first slide, the cover's. */
function partStarts(slides: readonly HandoutSlideInput[]): number[] {
  const sections = slides.flatMap((slide, index) =>
    slide.frontmatter["layout"] === "section" ? [index] : [],
  );
  return [0, ...sections.slice(1)];
}

/** The number of parts of the talk whose shown slides are `slides`. */
export function partCount(slides: readonly HandoutSlideInput[]): number {
  return partStarts(slides).length;
}

/** The slides of the handout of the talk whose shown slides are `slides`,
 *  in order, as the talk shows them: all of them, for `part` `null`, or
 *  those of part `part` (from 1), from its section slide to the slide before
 *  the next section. Part 1 starts at the first slide, so the cover is in
 *  it. A slide with `handoutHidden: true` is left out. Throws if the talk has
 *  no such part. */
export function handoutSlides(
  slides: readonly HandoutSlideInput[],
  part: number | null,
): HandoutSlide[] {
  return partOf(slides, part).filter(shown).map(handoutSlide);
}

/** All of `slides`, for `part` `null`, or those of part `part`. */
function partOf(
  slides: readonly HandoutSlideInput[],
  part: number | null,
): readonly HandoutSlideInput[] {
  if (part === null) return slides;
  const starts = partStarts(slides);
  const start = starts[part - 1];
  if (!Number.isInteger(part) || start === undefined) {
    throw new Error(
      `the talk has no part ${String(part)}: it has ${String(starts.length)}`,
    );
  }
  return slides.slice(start, starts[part]);
}

/** `slide`'s frontmatter `key`, a flag: false if it is not there. */
function flag(slide: HandoutSlideInput, key: string): boolean {
  const value = slide.frontmatter[key];
  if (value !== undefined && typeof value !== "boolean") {
    throw new Error(`slide ${String(slide.no)}: ${key} must be true or false`);
  }
  return value === true;
}

/** Whether `slide` is in the handout: it has no `handoutHidden: true`. */
function shown(slide: HandoutSlideInput): boolean {
  return !flag(slide, HIDDEN_KEY);
}

/** `slide` with the parts of its handout text. */
function handoutSlide(slide: HandoutSlideInput): HandoutSlide {
  const text = slide.handoutText;
  const replaces = flag(slide, REPLACES_KEY);
  try {
    return {
      no: slide.no,
      title: slide.title,
      parts: text === null ? [] : parseHandoutText(text),
      replaces,
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    throw new Error(`slide ${String(slide.no)}: ${message}`, {
      cause: error,
    });
  }
}

/** What the column beside a page's slide shows: the slide's parts up to the
 *  page's click. The newest are the parts of the greatest click up to it; a
 *  click with no part of its own keeps the last one newest. A slide whose
 *  parts replace each other shows no earlier ones. */
export interface Column {
  readonly earlier: readonly HandoutPart[];
  readonly newest: readonly HandoutPart[];
}

/** The column of `slide`'s page of `click`. */
export function columnAt(
  slide: Pick<HandoutSlide, "parts" | "replaces">,
  click: number,
): Column {
  const said = slide.parts.filter((part) => part.clicks <= click);
  const last = Math.max(...said.map((part) => part.clicks));
  return {
    earlier: slide.replaces ? [] : said.filter((part) => part.clicks < last),
    newest: said.filter((part) => part.clicks === last),
  };
}

/** The columns that `slide`'s pages show, each with the first click that
 *  shows it: one for each click that has a part. A page at a later click
 *  shows the column of the last click before it that has a part; a page
 *  before the first part has an empty column, which always fits. */
export function slideColumns(
  slide: Pick<HandoutSlide, "parts" | "replaces">,
): { readonly click: number; readonly column: Column }[] {
  const clicks = [...new Set(slide.parts.map((part) => part.clicks))];
  return clicks.map((click) => ({ click, column: columnAt(slide, click) }));
}

/** A column that a page of the handout shows, by its first page. */
export interface ColumnAt {
  readonly slide: HandoutSlide;
  readonly click: number;
  readonly column: Column;
}

/** Every column that a page of `slides` shows (`slideColumns`). */
export function talkColumns(slides: readonly HandoutSlide[]): ColumnAt[] {
  return slides.flatMap((slide) =>
    slideColumns(slide).map((each) => ({ slide, ...each })),
  );
}

/** The parts of `slide` after its last click, `lastClick`: no page shows
 *  them. Slidev counts a slide's clicks as it draws the slide. */
export function lateParts(
  slide: Pick<HandoutSlide, "parts">,
  lastClick: number,
): HandoutPart[] {
  return slide.parts.filter((part) => part.clicks > lastClick);
}

/** A part's Markdown as HTML, with the typographer, as the article's. */
export function partHtml(part: HandoutPart): string {
  return MARKDOWN.render(part.markdown);
}
