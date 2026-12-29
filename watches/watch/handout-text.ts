// The handout's text, from slides.md, in Markdown: for the text export
// (`pnpm handout:text`, reader-text.ts). The handout's own tool, the addon
// slidev-addon-handout, says what is handout text, which slides are in the
// handout, where a part starts, and which clicks a page shows. It reads
// slides.md as the tests do. What the slides show comes from its caller
// (`SlideViews`), because that needs a build and a browser (seen-slides.ts;
// docs/handout.md, "Export the text").

import { createJiti } from "jiti";
import type * as HandoutTool from "slidev-addon-handout/src/text.ts";
import { MARKDOWN } from "../addons/article/comment.ts";
import { wordCount } from "../addons/article/text.ts";
import { shownSlides } from "./deck.ts";
import type { DeckSlide } from "./deck.ts";
import type { SeenClick } from "./seen-slides.ts";
import { sectionNamed, sectionsBetween, WHOLE_TEXT } from "./text-extract.ts";
import type {
  CountedText,
  TextExtract,
  TextSection,
  TextWords,
} from "./text-extract.ts";

// Node does not run TypeScript that is in node_modules: jiti does, as in the
// tool's own command
const {
  TEXT_KEY,
  handoutCommentText,
  handoutSlides,
  pageClicks,
  pageOf,
  slideProblems,
} = await createJiti(import.meta.url).import<typeof HandoutTool>(
  "slidev-addon-handout/src/text.ts",
);

/** The text's name, in an error. */
const DOCUMENT = "handout";

/** What the slides show, for a reader who gets only the text. The slides are
 *  by their numbers in the talk (Slidev's). */
export interface SlideViews {
  /** What each slide shows at each click. */
  readonly seen: ReadonlyMap<number, readonly SeenClick[]>;
  /** The article's descriptions of its figures, by slide and click
   *  (`figureDescriptions`, article-text.ts): for a page with no
   *  `[visual: …]` of its own. */
  readonly described: ReadonlyMap<number, ReadonlyMap<number, string>>;
}

/** What the export with the slides goes through: the pages of the PDF, or the
 *  clicks of the live handout, which shows each click by itself. */
export type HandoutSteps = "pages" | "clicks";

/** A title of the handout, with its slides: one, or more if the slides after
 *  it have the same title, as a heading slide and the slide that follows it
 *  can (docs/slide-patterns.md, "Two sides of a trend"). */
interface HandoutSection extends TextSection {
  readonly slides: readonly HandoutTool.HandoutSlide[];
  /** Its first slide's layout. */
  readonly layout: unknown;
}

/** The sections of the handout, in order, in the talk's parts. */
function handoutParts(slides: readonly DeckSlide[]): HandoutSection[][] {
  const shown = shownSlides(slides);
  const inputs = shown.map((slide, index) => ({
    no: index + 1,
    title: slide.title,
    // as the tool's preparser gives it
    frontmatter: {
      ...slide.frontmatter,
      [TEXT_KEY]: handoutCommentText(slide.content) ?? "",
    },
    note: slide.note,
  }));
  const sectionsOf = (
    part: readonly HandoutTool.HandoutSlide[],
  ): HandoutSection[] => {
    const sections: (HandoutSection & {
      slides: HandoutTool.HandoutSlide[];
    })[] = [];
    for (const slide of part) {
      const { no, title } = slide;
      const before = sections.at(-1);
      if (before?.titles.includes(title)) {
        before.slides.push(slide);
        continue;
      }
      sections.push({
        slides: [slide],
        layout: shown[no - 1]?.frontmatter["layout"],
        titles: title === "" ? [] : [title],
        line: title || `(slide ${String(no)})`,
      });
    }
    return sections;
  };
  // each slide is in one part, so the parts end when they have them all
  let left = handoutSlides(inputs, null).length;
  const parts: HandoutSection[][] = [];
  while (left > 0) {
    const part = handoutSlides(inputs, parts.length + 1);
    left -= part.length;
    parts.push(sectionsOf(part));
  }
  return parts;
}

/** The sections of the handout, in order, with their titles. */
export function handoutSections(
  slides: readonly DeckSlide[],
): readonly TextSection[] {
  return handoutParts(slides).flat();
}

/** The sections of `parts` that `extract` asks for. Throws if the handout has
 *  no such part or section, or if `last` comes before `first`. */
function extracted(
  parts: readonly HandoutSection[][],
  extract: TextExtract,
): readonly HandoutSection[] {
  switch (extract.kind) {
    case "all":
      return parts.flat();
    case "part": {
      const part = parts[extract.number - 1];
      if (!part) {
        throw new Error(`the handout has no part ${String(extract.number)}`);
      }
      return part;
    }
    case "sections": {
      const { first, last } = extract;
      if (first !== null) {
        return sectionsBetween(parts.flat(), first, last, DOCUMENT);
      }
      const end = sectionNamed(parts.flat(), last, DOCUMENT);
      const part = parts.find((sections) => sections.includes(end)) ?? [];
      return part.slice(0, part.indexOf(end) + 1);
    }
  }
}

/** The marks that point to a slide's sources: `<sup>1</sup>`, `<sup>1,2</sup>`. */
const SOURCE_MARKS = /<sup>\d+(?:,\s*\d+)*<\/sup>/g;

/** The prose in a part of the handout text, in Markdown: without its
 *  sources, which are its numbered lists, and the marks that point to them
 *  (docs/handout.md, "The handout text"). */
function proseOf(markdown: string): string {
  const sources = MARKDOWN.parse(markdown).flatMap((token) =>
    token.type === "ordered_list_open" && token.level === 0 && token.map
      ? [token.map]
      : [],
  );
  return markdown
    .split("\n")
    .filter(
      (_, line) => !sources.some(([start, end]) => line >= start && line < end),
    )
    .join("\n")
    .replace(SOURCE_MARKS, "")
    .trim();
}

/** The prose of `slide`'s handout text, in Markdown, a text for each part. */
function authoredTexts({ parts }: HandoutTool.HandoutSlide): string[] {
  return parts
    .map((part) => proseOf(part.markdown))
    .filter((prose) => prose !== "");
}

/** The handout text of `slide`, in Markdown, a text for each part and
 *  caption, in order of their clicks, and at one click the captions first,
 *  as on the page. */
function describedTexts({
  parts,
  captions,
}: HandoutTool.HandoutSlide): HandoutTool.HandoutPart[] {
  const credits = captions.map(({ clicks, markdown }) => ({
    clicks,
    markdown: `**Credit:** ${markdown}`,
  }));
  return [...credits, ...parts].sort((one, other) => one.clicks - other.clicks);
}

/** A page of the handout, or a click of the live handout, with what its slide
 *  shows. */
interface SeenPage {
  readonly slide: HandoutTool.HandoutSlide;
  readonly run: HandoutTool.PageRun;
  /** What the slide shows on the page, and on the slide's page before it. */
  readonly now: SeenClick;
  readonly before: SeenClick | null;
  /** The pictures that the page before did not have. */
  readonly newPictures: readonly string[];
  /** Whether something is drawn that the page before did not have. */
  readonly drawingChanges: boolean;
  /** The descriptions of what is drawn, if there are any: those of the
   *  page's clicks, or else the article's, if a picture of the page does not
   *  describe itself, and big words do not cover what the article shows. */
  readonly descriptions: readonly string[];
}

/** The pages of `slide`, or its clicks. Throws if its handout does not fit its
 *  clicks. */
function seenPages(
  paged: HandoutTool.HandoutSlide,
  { seen, described }: SlideViews,
  steps: HandoutSteps,
): SeenPage[] {
  const slide: HandoutTool.HandoutSlide =
    steps === "clicks" ? { ...paged, pages: "each" } : paged;
  const clicks = seen.get(slide.no) ?? [];
  const last = clicks.length - 1;
  const [problem] = slideProblems(slide, last);
  if (problem !== undefined) throw new Error(`${slide.title}: ${problem}`);
  let before: SeenClick | null = null;
  const pages: SeenPage[] = [];
  for (const click of pageClicks(slide, last)) {
    const now = clicks[click];
    if (!now) throw new Error(`${slide.title}: no click ${String(click)}`);
    const run = pageOf(slide, click, last);
    const newPictures = missingFrom(now.pictures, before?.pictures);
    const visuals = slide.visuals
      .filter(({ clicks }) => clicks >= run.first && clicks <= run.last)
      .map(({ markdown }) => markdown);
    const article = described.get(slide.no)?.get(click)?.replace(/\s+/g, " ");
    pages.push({
      slide,
      run,
      now,
      before,
      newPictures,
      drawingChanges:
        now.drawing !== null && now.drawing !== (before?.drawing ?? null),
      descriptions:
        visuals.length === 0 &&
        newPictures.length === 0 &&
        !now.covered &&
        article
          ? [article]
          : visuals,
    });
    before = now;
  }
  return pages;
}

/** The texts of `texts` that `others` does not have. */
function missingFrom(
  texts: readonly string[],
  others: readonly string[] = [],
): string[] {
  return texts.filter((text) => !others.includes(text));
}

/** The words of an alt text that name a picture that goes. */
const PICTURE_NAME_WORDS = 8;

/** The start of a picture's alt text, to name it. */
function pictureName(alt: string): string {
  const words = alt.split(" ");
  return words.length <= PICTURE_NAME_WORDS
    ? alt.replace(/\.$/, "")
    : `${words.slice(0, PICTURE_NAME_WORDS).join(" ")}…`;
}

const quoted = (texts: readonly string[]): string =>
  texts.map((text) => `"${text}"`).join("; ");
const sentence = (text: string): string =>
  /[.!?…]["”)]?$/.test(text) ? text : `${text}.`;

/** What the slide shows on `page`, or what changes on it from the page
 *  before, in brackets; nothing if nothing changes. A click of the live
 *  handout has its number, and one with text (`hasText`) always has a block,
 *  so that the texts of two clicks do not look like one. `describedAt` is the
 *  later click that describes what is drawn, if this one does not. */
function slideBlock(
  page: SeenPage,
  steps: HandoutSteps,
  hasText: boolean,
  describedAt: number | null,
): string[] {
  const { run, now, before, newPictures, drawingChanges, descriptions } = page;
  const words = missingFrom(now.words, before?.words);
  const goneWords = missingFrom(before?.words ?? [], now.words);
  const gonePictures = missingFrom(before?.pictures ?? [], now.pictures);
  const changes = [
    ...(words.length > 0 ? [`${before ? "Adds " : ""}${quoted(words)}.`] : []),
    ...(goneWords.length > 0 ? [`Removes ${quoted(goneWords)}.`] : []),
    ...newPictures.map((alt) => `Picture: ${sentence(alt)}`),
    ...gonePictures.map((alt) => `Removes the picture "${pictureName(alt)}".`),
  ];
  const facts = [
    // a list of all that they cover would hide the point
    ...(now.covered && !before?.covered
      ? [`Big words cover the whole slide: ${quoted(now.words)}.`]
      : changes),
    ...descriptions.map((text) => `Visual: ${sentence(text)}`),
    ...(drawingChanges && descriptions.length === 0
      ? [
          `Visual: ${before ? "the drawing changes" : "a drawing"}, ${describedAt === null ? "not described" : `described at click ${String(describedAt)}`}.`,
        ]
      : []),
  ];
  const click = `Click ${String(run.last)}. `;
  if (facts.length === 0) {
    return steps === "clicks" && before && hasText
      ? [`[${click}The slide does not change.]`]
      : [];
  }
  const label = before ? "Slide changes" : "Slide";
  return [
    `[${steps === "clicks" && before ? click : ""}${label}: ${facts.join(" ")}]`,
  ];
}

/** The texts of a section's slides, in order. With `views`, each of the
 *  handout's `steps` starts with what its slide shows (`slideBlock`). */
function sectionTexts(
  { slides }: HandoutSection,
  views: SlideViews | null,
  steps: HandoutSteps,
): string[] {
  return slides.flatMap((slide) => {
    const texts = describedTexts(slide);
    if (!views) return texts.map(({ markdown }) => markdown);
    const pages = seenPages(slide, views, steps);
    const last = pages.at(-1)?.run.last ?? 0;
    return pages.flatMap((page) => {
      // a later click of the same page of the PDF can have the description
      const pdfPage = pageOf(slide, page.run.last, last);
      const describing = pages.find(
        ({ run, descriptions }) =>
          run.last > page.run.last &&
          run.last <= pdfPage.last &&
          descriptions.length > 0,
      );
      const said = texts.filter(
        ({ clicks }) => clicks >= page.run.first && clicks <= page.run.last,
      );
      return [
        ...slideBlock(
          page,
          steps,
          said.length > 0,
          describing?.run.last ?? null,
        ),
        ...said.map(({ markdown }) => markdown),
      ];
    });
  });
}

/** The numbers of the slides that `extract` covers. */
export function handoutSlideNumbers(
  slides: readonly DeckSlide[],
  extract: TextExtract = WHOLE_TEXT,
): number[] {
  return extracted(handoutParts(slides), extract).flatMap((section) =>
    section.slides.map(({ no }) => no),
  );
}

/** The pages on which something is drawn, or a drawing changes, with no
 *  description: a line for each slide, with the pages' clicks. */
export function undescribedPages(
  slides: readonly DeckSlide[],
  extract: TextExtract,
  views: SlideViews,
): string[] {
  return extracted(handoutParts(slides), extract)
    .flatMap((section) => section.slides)
    .flatMap((slide) => {
      const clicks = seenPages(slide, views, "pages")
        .filter((page) => page.drawingChanges && page.descriptions.length === 0)
        .map((page) => String(page.run.last));
      return clicks.length === 0
        ? []
        : [
            `${slide.title || `(slide ${String(slide.no)})`}: ${clicks.join(", ")}`,
          ];
    });
}

/** A section's heading, in Markdown: the cover's, a part's or a slide's. */
function heading({ layout, line }: HandoutSection): string {
  const level = layout === "cover" ? 1 : layout === "section" ? 2 : 3;
  return `${"#".repeat(level)} ${line}`;
}

/** The handout as Markdown, for `extract`, in `words`: each section's title,
 *  and its slides' handout text; and, with `views`, what the slide shows at
 *  each of the `steps`, but not in the authored words. */
export function handoutText(
  slides: readonly DeckSlide[],
  extract: TextExtract = WHOLE_TEXT,
  words: TextWords = "described",
  views: SlideViews | null = null,
  steps: HandoutSteps = "pages",
): string {
  const chunks = extracted(handoutParts(slides), extract).flatMap((section) => [
    heading(section),
    ...(words === "authored"
      ? section.slides.flatMap(authoredTexts)
      : sectionTexts(section, views, steps)),
  ]);
  // a caption or a source that is taken out leaves its empty lines
  return `${chunks.join("\n\n").replace(/\n{3,}/g, "\n\n")}\n`;
}

/** The words of the slides' titles and of their handout text's prose, for
 *  `extract`: a row for each part of the whole handout; else one row. */
export function handoutWords(
  slides: readonly DeckSlide[],
  extract: TextExtract = WHOLE_TEXT,
): CountedText[] {
  const counted = (
    name: string,
    sections: readonly HandoutSection[],
  ): CountedText => {
    const texts = sections.flatMap((section) => [
      ...section.titles,
      ...section.slides.flatMap(authoredTexts),
    ]);
    // a part's name is its section slide's title, not the cover's before it
    const named =
      sections.find(({ layout }) => layout === "section") ?? sections[0];
    return {
      name,
      title: named?.line ?? "",
      words: {
        body: texts.reduce((sum, text) => sum + wordCount(text), 0),
        asides: 0,
      },
    };
  };
  const parts = handoutParts(slides);
  switch (extract.kind) {
    case "all":
      return parts.map((part, index) =>
        counted(`Part ${String(index + 1)}`, part),
      );
    case "part":
      return [
        counted(`Part ${String(extract.number)}`, extracted(parts, extract)),
      ];
    case "sections":
      return [counted("Sections", extracted(parts, extract))];
  }
}
