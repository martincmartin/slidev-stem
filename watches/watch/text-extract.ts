// What the command for the talk's reader text (reader-text.ts) can give of a
// text, and how it finds a slide by its title: the same for the article's text
// (article-text.ts) and the handout's (handout-text.ts).

import type { PageWords } from "../addons/article/text.ts";

/** What to export: the whole text; a part (`number`, from 1); or the
 *  sections from `first` through `last`, also across parts. With no `first`,
 *  they start where `last`'s part starts, and have nothing from another
 *  part. A section is one slide's text, and is found by the slide's title
 *  (`sectionNamed`). One section is `first` and `last` the same. */
export type TextExtract =
  | { readonly kind: "all" }
  | { readonly kind: "part"; readonly number: number }
  | {
      readonly kind: "sections";
      readonly first: string | null;
      readonly last: string;
    };

export const WHOLE_TEXT: TextExtract = { kind: "all" };

/** `described`: all that a reader gets, and what the export says about it,
 *  such as a figure's description or "Credit:". `authored`: only the prose
 *  that the talk's source holds and a reader reads, for an AI-text
 *  detector; `--count` counts its words. */
export type TextWords = "described" | "authored";

/** A slide's section of a text, by the titles that find it. */
export interface TextSection {
  /** Its titles: none for a slide with no title. */
  readonly titles: readonly string[];
  /** Its line in a list of the sections. */
  readonly line: string;
}

/** A row of the word table: some of a text, with a name and a title. */
export interface CountedText {
  readonly name: string;
  readonly title: string;
  readonly words: PageWords;
}

/** The fewest characters of a title's start that `sectionNamed` takes for
 *  the whole title: fewer could match a title by chance ("a" for "Age of
 *  Sail"). */
export const TITLE_PREFIX_LENGTH = 4;

/** The one section of `sections`, those of the text called `document`, with
 *  the title `title`, in any case; else, if `title` has at least
 *  `TITLE_PREFIX_LENGTH` characters, the one with a title that starts with
 *  it. So a title wins over a longer title that it starts. Throws, with the
 *  titles that match or else all the titles, if no section matches, or more
 *  than one. */
export function sectionNamed<Section extends TextSection>(
  sections: readonly Section[],
  title: string,
  document: string,
): Section {
  const key = (text: string): string => text.trim().toLowerCase();
  const wanted = key(title);
  const matching = (test: (text: string) => boolean): Section[] =>
    sections.filter(({ titles }) => titles.some((text) => test(key(text))));
  const exact = matching((text) => text === wanted);
  const matches =
    exact.length > 0 || wanted.length < TITLE_PREFIX_LENGTH
      ? exact
      : matching((text) => text.startsWith(wanted));
  const [match] = matches;
  if (match && matches.length === 1) return match;
  const list = (listed: readonly Section[]): string =>
    listed.map(({ line }) => `  ${line}`).join("\n");
  if (matches.length > 1) {
    throw new Error(
      exact.length > 1
        ? `more than one slide has the title "${title}":\n${list(matches)}`
        : `more than one slide has a title that starts with "${title}":\n${list(matches)}`,
    );
  }
  const start =
    wanted.length < TITLE_PREFIX_LENGTH
      ? `, and a title's start needs ${String(TITLE_PREFIX_LENGTH)} characters`
      : ", or one that starts with it";
  throw new Error(
    `no slide in the ${document} has the title "${title}"${start}; its titles:\n${list(sections)}`,
  );
}

/** The sections of `sections`, those of the text called `document`, from the
 *  one with the title `first` through the one with the title `last`. Throws
 *  as `sectionNamed` does, or if `last` comes before `first`. */
export function sectionsBetween<Section extends TextSection>(
  sections: readonly Section[],
  first: string,
  last: string,
  document: string,
): Section[] {
  const end = sections.indexOf(sectionNamed(sections, last, document));
  const start = sections.indexOf(sectionNamed(sections, first, document));
  if (end < start) {
    throw new Error(`the section "${last}" comes before "${first}"`);
  }
  return sections.slice(start, end + 1);
}
