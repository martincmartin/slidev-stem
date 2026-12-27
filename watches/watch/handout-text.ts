// The handout's text, from slides.md, in Markdown: for the text export
// (`pnpm handout:text`, reader-text.ts). The handout's own tool, the addon
// slidev-addon-handout, says what is handout text, which slides are in the
// handout, and where a part starts. It reads slides.md as the tests do: no
// build and no browser (docs/handout.md, "Export the text").

import { createJiti } from "jiti";
import type * as HandoutTool from "slidev-addon-handout/src/text.ts";
import { MARKDOWN } from "../addons/article/comment.ts";
import { wordCount } from "../addons/article/text.ts";
import { shownSlides } from "./deck.ts";
import type { DeckSlide } from "./deck.ts";
import { sectionNamed, sectionsBetween, WHOLE_TEXT } from "./text-extract.ts";
import type {
  CountedText,
  TextExtract,
  TextSection,
  TextWords,
} from "./text-extract.ts";

// Node does not run TypeScript that is in node_modules: jiti does, as in the
// tool's own command
const { TEXT_KEY, handoutCommentText, handoutSlides } = await createJiti(
  import.meta.url,
).import<typeof HandoutTool>("slidev-addon-handout/src/text.ts");

/** The text's name, in an error. */
const DOCUMENT = "handout";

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

/** The handout text of `slide`, in Markdown, a text for each part and
 *  caption, in order of their clicks, and at one click the captions first,
 *  as on the page. If `words` are `authored`, only the parts' prose. */
function slideTexts(
  { parts, captions }: HandoutTool.HandoutSlide,
  words: TextWords,
): string[] {
  if (words === "authored") {
    return parts
      .map((part) => proseOf(part.markdown))
      .filter((prose) => prose !== "");
  }
  const credits = captions.map(({ clicks, markdown }) => ({
    clicks,
    markdown: `**Credit:** ${markdown}`,
  }));
  return [...credits, ...parts]
    .sort((one, other) => one.clicks - other.clicks)
    .map(({ markdown }) => markdown);
}

/** The texts of a section's slides (`slideTexts`), in order. */
function sectionTexts({ slides }: HandoutSection, words: TextWords): string[] {
  return slides.flatMap((slide) => slideTexts(slide, words));
}

/** A section's heading, in Markdown: the cover's, a part's or a slide's. */
function heading({ layout, line }: HandoutSection): string {
  const level = layout === "cover" ? 1 : layout === "section" ? 2 : 3;
  return `${"#".repeat(level)} ${line}`;
}

/** The handout as Markdown, for `extract`, in `words`: each section's title,
 *  and its slides' handout text. */
export function handoutText(
  slides: readonly DeckSlide[],
  extract: TextExtract = WHOLE_TEXT,
  words: TextWords = "described",
): string {
  const chunks = extracted(handoutParts(slides), extract).flatMap((section) => [
    heading(section),
    ...sectionTexts(section, words),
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
      ...sectionTexts(section, "authored"),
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
