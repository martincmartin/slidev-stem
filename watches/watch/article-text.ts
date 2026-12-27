// The article's text, from slides.md: its pages as the article plans them, in
// Markdown for the text export (`pnpm article:text`, reader-text.ts) and the
// talk's tests, or in HTML for its posts (../wordpress/). It reads slides.md
// as the tests do: no build and no browser (docs/article.md, "Export the
// text").

import {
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
import { articleMarkdown, pageWords } from "../addons/article/text.ts";
import {
  ACTION_WORDS,
  BUTTON_WORDS,
  speedUpWords,
  defaultFigures,
  stepSettings,
  pictureKey,
  SLIDER_WORDS,
} from "./article.ts";
import { shownSlides } from "./deck.ts";
import type { DeckSlide } from "./deck.ts";
import type { Watch } from "./generate.ts";
import { sectionNamed, sectionsBetween, WHOLE_TEXT } from "./text-extract.ts";
import type {
  CountedText,
  TextExtract,
  TextSection,
  TextWords,
} from "./text-extract.ts";

/** The text's name, in an error. */
const DOCUMENT = "article";

/** The article's page for `extract`, as the page plans it, with its text in
 *  Markdown. A figure's `slide` is its slide's place in `shownSlides`, from
 *  1. The whole article is one page, and has each slide for every page once.
 *  Throws if the article has no such part or section, or if `last` comes
 *  before `first`. */
export function markdownPage(
  slides: readonly DeckSlide[],
  watch: Watch,
  extract: TextExtract = WHOLE_TEXT,
): PageBlock[] {
  const inputs = slideInputs(slides, watch);
  switch (extract.kind) {
    case "all":
      return pagePlan(inputs);
    case "part":
      return pageSlidesPlan(partOf(inputs, extract.number).slides);
    case "sections": {
      const sections = sectionsOf(slides, inputs);
      if (extract.first !== null) {
        return pagePlan(
          sectionsBetween(sections, extract.first, extract.last, DOCUMENT).map(
            ({ input }) => input,
          ),
        );
      }
      const last = sectionNamed(sections, extract.last, DOCUMENT).input;
      for (const page of articlePages(inputs)) {
        // the cover's title on a later page is not the cover's section
        const end = page.slides.findIndex(
          ({ slide, titleOnly }) => slide === last && !titleOnly,
        );
        if (end >= 0) return pageSlidesPlan(page.slides.slice(0, end + 1));
      }
      // sectionNamed finds only a slide that is in the article
      throw new Error(`no page has the section "${extract.last}"`);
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

/** A part as its post has it. */
export interface HtmlPart {
  /** The part's page: its text in HTML, and a figure's alt text as plain
   *  text. */
  readonly page: PageBlock[];
  /** The section slide that starts the part, with its
   *  `articleDocumentTitle`, `articleDescription` and `articlePost`; `null`
   *  for a talk with no section. */
  readonly section: SlideInput | null;
}

/** Each part, in order, as its post has it. */
export function htmlParts(
  slides: readonly DeckSlide[],
  watch: Watch,
): HtmlPart[] {
  return articlePages(slideInputs(slides, watch, renderedPart)).map((page) => ({
    page: pageSlidesPlan(page.slides),
    section: page.section,
  }));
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

/** A slide in the article. Its titles are its title in the article and its
 *  title on the slide: `--section` takes either. */
export interface ArticleSection extends TextSection {
  readonly input: SlideInput;
}

/** The slides in the article, in order. `inputs` are `slideInputs(slides)`. */
function sectionsOf(
  slides: readonly DeckSlide[],
  inputs: readonly SlideInput[],
): ArticleSection[] {
  const shown = shownSlides(slides);
  return inputs
    .filter((input) => !input.hidden)
    .map((input) => {
      // an empty title is none
      const slideTitle = (shown[input.no - 1]?.title ?? "") || null;
      return {
        input,
        titles: [input.title, slideTitle].filter((title) => title !== null),
        line: sectionLine(input, slideTitle),
      };
    });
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
function sectionLine(input: SlideInput, slideTitle: string | null): string {
  if (input.title === null && slideTitle) {
    return `${slideTitle} (no heading in the article)`;
  }
  const title = input.title ?? `(slide ${String(input.no)})`;
  return slideTitle && slideTitle !== input.title
    ? `${title} (on the slide: ${slideTitle})`
    : title;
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
 *  `words` (`TextWords`). A figure's controls are its slider and its
 *  buttons, at any of its steps, in their own words. */
export function articleText(
  slides: readonly DeckSlide[],
  watch: Watch,
  extract: TextExtract = WHOLE_TEXT,
  words: TextWords = "described",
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

/** The alt text of the article's figures, by the slide's place in
 *  `shownSlides`, from 1, and the click that the figure starts at. */
export function figureDescriptions(
  slides: readonly DeckSlide[],
  watch: Watch,
): ReadonlyMap<number, ReadonlyMap<number, string>> {
  const descriptions = new Map<number, Map<number, string>>();
  for (const block of markdownPage(slides, watch)) {
    if (block.kind !== "figure" || block.alt === null) continue;
    const [click] = block.steps;
    if (click === undefined) continue;
    const ofSlide = descriptions.get(block.slide) ?? new Map<number, string>();
    descriptions.set(block.slide, ofSlide.set(click, block.alt));
  }
  return descriptions;
}

/** The words that a reader reads (`pageWords`) of each page that
 *  `extract` covers, in order, each with a row name and its title: every
 *  part's page for the whole article; else the one part, or the
 *  sections. */
export function articleWords(
  slides: readonly DeckSlide[],
  watch: Watch,
  extract: TextExtract = WHOLE_TEXT,
): CountedText[] {
  const counted = (name: string, page: readonly PageBlock[]): CountedText => {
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
  const part = (number: number): CountedText =>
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
