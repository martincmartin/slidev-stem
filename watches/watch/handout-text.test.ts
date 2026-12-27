// The handout's text export (handout-text.ts), on small decks and on the
// talk's slides.

import assert from "node:assert/strict";
import { test } from "node:test";
import { deckSlides, shownSlides } from "./deck.ts";
import type { DeckSlide } from "./deck.ts";
import { handoutSections, handoutText, handoutWords } from "./handout-text.ts";

/** A slide with `title`, handout text and frontmatter. */
function slide(
  title: string,
  handout: string,
  frontmatter: Record<string, unknown> = {},
): DeckSlide {
  return {
    title,
    frontmatter,
    content: `# ${title}\n\n<!-- handout\n${handout}\n-->`,
    note: "",
  };
}

const DECK: readonly DeckSlide[] = [
  slide("Cover", "Welcome.", { layout: "cover" }),
  slide("Part One", "", { layout: "section" }),
  slide(
    "Jeans",
    `
> [!credit]
> [Vest.](https://example.org/vest) A dealer.

Cheap watches.<sup>1</sup>

1. An author,
   ["A title,"](https://example.org/title) 2003.

[click:2] A pocket.<sup>1,2</sup>

> [!credit]
> Jeans. CC0.

2. Another author.

It was for a watch.`,
  ),
  slide("Not shown", "Hidden from the talk.", { hide: true }),
  slide("Backup", "Hidden from the handout.", { handoutHidden: true }),
  slide("Part Two", "Style.", { layout: "section" }),
  slide("Fashion", "A heading slide.", { layout: "subsection" }),
  slide("Fashion", "- A bullet\n- Another"),
  slide("", "No title."),
];

test("the handout's text is each title and its text, in the order of the clicks", () => {
  assert.equal(
    handoutText(DECK, { kind: "part", number: 1 }),
    `# Cover

Welcome.

## Part One

### Jeans

**Credit:** [Vest.](https://example.org/vest) A dealer.

Cheap watches.<sup>1</sup>

1. An author,
   ["A title,"](https://example.org/title) 2003.

**Credit:** Jeans. CC0.

A pocket.<sup>1,2</sup>

2. Another author.

It was for a watch.
`,
  );
  const text = handoutText(DECK);
  assert.ok(!text.includes("Hidden"), "no hidden slide");
  assert.equal(text.match(/^### Fashion$/gm)?.length, 1, "one heading");
  assert.ok(text.includes("A heading slide.\n\n- A bullet\n- Another\n"));
  assert.ok(text.includes("### (slide 8)\n\nNo title."), text);
});

test("the authored text has no source, no mark and no caption", () => {
  assert.equal(
    handoutText(
      DECK,
      { kind: "sections", first: "jeans", last: "jeans" },
      "authored",
    ),
    `### Jeans

Cheap watches.

A pocket.

It was for a watch.
`,
  );
});

test("the word count has the words of the authored text, and a row for each part", () => {
  const rows = handoutWords(DECK);
  assert.deepEqual(
    rows.map(({ name, title, words }) => [name, title, words.body]),
    [
      // Cover, Welcome; Part One; Jeans, and its 2 + 2 + 5 words
      ["Part 1", "Part One", 14],
      // Part Two, Style; Fashion, 3 + 3 words; No title
      ["Part 2", "Part Two", 12],
    ],
  );
});

test("a section, a part's start and a range are found by title", () => {
  const headings = (first: string | null, last: string): string[] =>
    handoutText(DECK, { kind: "sections", first, last }).match(/^#+ .*$/gm) ??
    [];
  assert.deepEqual(headings("fash", "fash"), ["### Fashion"]);
  assert.deepEqual(headings(null, "Fashion"), ["## Part Two", "### Fashion"]);
  assert.deepEqual(headings("jeans", "part two"), ["### Jeans", "## Part Two"]);
  assert.throws(
    () => headings("fashion", "jeans"),
    /the section "jeans" comes before "fashion"/,
  );
  assert.throws(
    () => headings(null, "backup"),
    /no slide in the handout has the title "backup"/,
  );
  assert.throws(
    () => handoutText(DECK, { kind: "part", number: 3 }),
    /the handout has no part 3/,
  );
});

test("each slide of the talk's handout can be exported by its title", async () => {
  const slides = await deckSlides();
  const sections = handoutSections(slides);
  const parts = shownSlides(slides).filter(
    ({ frontmatter }) => frontmatter["layout"] === "section",
  );
  assert.equal(handoutWords(slides).length, parts.length);
  assert.ok(sections.length > parts.length);
  for (const { titles } of sections) {
    const [title] = titles;
    assert.ok(title, "a slide with no title");
    handoutText(slides, { kind: "sections", first: title, last: title });
  }
});

test("the talk's authored handout has no source, no mark and no caption", async () => {
  const text = handoutText(await deckSlides(), { kind: "all" }, "authored");
  assert.ok(!/<sup>|\*\*Credit:|^\d+\. /m.test(text));
});
