// The label of the part that a slide is in, for the subsection layout: the
// eyebrow and the title of the part's section slide. It is not in layouts/,
// because Slidev would take a file there for a layout.
import type { SlideRoute } from "@slidev/client";

/** The label of the part that slide `no` is in, for example `PART 3 • Look Good
 *  on Your Wrist`: the last section slide before it gives the words. Throws if
 *  there is none. */
export function partLabel(slides: readonly SlideRoute[], no: number): string {
  const section = slides
    .filter((slide) => slide.no < no)
    .findLast((slide) => slide.meta.slide.frontmatter["layout"] === "section");
  if (section === undefined) {
    throw new Error(
      `slide ${String(no)}: no section slide before a subsection`,
    );
  }
  const { frontmatter, title } = section.meta.slide;
  return [frontmatter["eyebrow"], title].filter(Boolean).join(" • ");
}
