// The deck's slides as Slidev reads them, with each `src:` import merged: for
// the tests, which read a slide's frontmatter from slides.md, not from a copy.

import { fileURLToPath } from "node:url";
import { loadDeck } from "../addons/article/talk.ts";

/** The talk's directory. */
export const TALK = fileURLToPath(new URL("..", import.meta.url));

export interface DeckSlide {
  title: string;
  frontmatter: Record<string, unknown>;
  /** The slide's Markdown, with its comments but the last. */
  content: string;
  /** The last comment: the speaker note. */
  note: string;
}

/** Every slide of `talk`'s slides.md (by default, this talk's), hidden ones
 *  too, in order. */
export async function deckSlides(talk: string = TALK): Promise<DeckSlide[]> {
  const deck = await loadDeck(talk);
  return deck.slides.map((slide) => ({
    title: slide.title ?? "",
    frontmatter: slide.frontmatter as Record<string, unknown>,
    content: slide.content,
    note: slide.note ?? "",
  }));
}

/** The slides that show: Slidev leaves the hidden ones out. */
export function shownSlides(slides: readonly DeckSlide[]): DeckSlide[] {
  return slides.filter((slide) => slide.frontmatter["hide"] !== true);
}

/** The frontmatter of the first slide with this title. Throws if none has. */
export async function slideFrontmatter(
  title: string,
): Promise<Record<string, unknown>> {
  const found = (await deckSlides()).find((slide) => slide.title === title);
  if (!found) throw new Error(`no slide titled ${title}`);
  return found.frontmatter;
}
