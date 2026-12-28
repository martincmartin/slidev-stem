// The handout's text export (handout-text.ts), on small decks and on the
// talk's slides.

import assert from "node:assert/strict";
import { test } from "node:test";
import { deckSlides, shownSlides } from "./deck.ts";
import type { DeckSlide } from "./deck.ts";
import {
  handoutSections,
  handoutSlideNumbers,
  handoutText,
  handoutWords,
  undescribedPages,
} from "./handout-text.ts";
import type { SlideViews } from "./handout-text.ts";
import type { SeenClick } from "./seen-slides.ts";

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

/** What a slide shows at a click: `words`, and no picture or drawing if not
 *  given. */
function seenClick(
  words: readonly string[],
  { pictures = [], drawing = null, covered = false }: Partial<SeenClick> = {},
): SeenClick {
  return { words, pictures, drawing, covered };
}

const WHEELS: readonly DeckSlide[] = [
  slide(
    "Wheels",
    `
Two wheels.

[click]

[visual: The big wheel
stops.]

It stops.

[click:3]

At the end.`,
    // one page for clicks 2 and 3
    { handoutPages: [0, 1, 3, 4] },
  ),
];
const WHEEL_VIEWS: SlideViews = {
  seen: new Map([
    [
      1,
      [
        seenClick(["Wheels", "Small"], { drawing: "turning" }),
        seenClick(["Wheels", "Small"], { drawing: "stopped" }),
        seenClick(["Wheels", "Never on a page"], { drawing: "stopped" }),
        seenClick(["Wheels", "Big"], { drawing: "one wheel" }),
        seenClick(["Wheels", "Big"], {
          pictures: ["A photo of a very old wheel, in a museum in London"],
        }),
      ],
    ],
  ]),
  described: new Map([
    [
      1,
      new Map([
        [0, "Two wheels,\nturning."],
        [1, "Not used: the slide has its own"],
        [4, "Not used: the photo describes itself"],
      ]),
    ],
  ]),
};

test("with what the slides show, each page starts with it, and then with what changes", () => {
  assert.equal(
    handoutText(WHEELS, undefined, "described", WHEEL_VIEWS),
    `### Wheels

[Slide: "Wheels"; "Small". Visual: Two wheels, turning.]

Two wheels.

[Slide changes: Visual: The big wheel stops.]

It stops.

[Slide changes: Adds "Big". Removes "Small". Visual: the drawing changes, not described.]

[Slide changes: Picture: A photo of a very old wheel, in a museum in London.]

At the end.
`,
  );
});

test("big words that cover the slide are all that it says", () => {
  const views: SlideViews = {
    seen: new Map([
      [
        1,
        [
          seenClick(["Ship", "2 days"], { pictures: ["A ship"], drawing: "a" }),
          seenClick(["80 lives"], { covered: true }),
        ],
      ],
    ]),
    // the article's figure does not show the big words
    described: new Map([[1, new Map([[1, "Not used: the map is covered"]])]]),
  };
  const ship = (text: string) => [slide("Ship", text)];
  assert.match(
    handoutText(ship("One.\n\n[click] Two."), undefined, "described", views),
    /\n\n\[Slide changes: Big words cover the whole slide: "80 lives"\.\]\n\nTwo\.\n$/,
  );
  assert.match(
    handoutText(
      ship("One.\n\n[click] [visual: On blue.] Two."),
      undefined,
      "described",
      views,
    ),
    /slide: "80 lives"\. Visual: On blue\.\]/,
  );
});

test("in the live handout, each click with text or a change has its own block", () => {
  assert.equal(
    handoutText(WHEELS, undefined, "described", WHEEL_VIEWS, "clicks"),
    `### Wheels

[Slide: "Wheels"; "Small". Visual: Two wheels, turning.]

Two wheels.

[Click 1. Slide changes: Visual: The big wheel stops.]

It stops.

[Click 2. Slide changes: Adds "Never on a page". Removes "Small".]

[Click 3. Slide changes: Adds "Big". Removes "Never on a page". Visual: the drawing changes, not described.]

[Click 4. Slide changes: Picture: A photo of a very old wheel, in a museum in London.]

At the end.
`,
  );
  // a page of the PDF for both clicks, described at its last
  assert.match(
    handoutText(
      [slide("Two", "[click] [visual: Two.]", { handoutPages: "last" })],
      undefined,
      "described",
      {
        seen: new Map([
          [
            1,
            [
              seenClick([], { drawing: "one" }),
              seenClick([], { drawing: "two" }),
            ],
          ],
        ]),
        described: new Map(),
      },
      "clicks",
    ),
    /\[Slide: Visual: a drawing, described at click 1\.\]\n\n\[Click 1\. Slide changes: Visual: Two\.\]/,
  );
  const same = seenClick(["Two"]);
  assert.equal(
    handoutText(
      [slide("Two", "One.\n\n[click:2] Two.", { handoutPages: "last" })],
      undefined,
      "described",
      { seen: new Map([[1, [same, same, same]]]), described: new Map() },
      "clicks",
    ),
    '### Two\n\n[Slide: "Two".]\n\nOne.\n\n[Click 2. The slide does not change.]\n\nTwo.\n',
  );
});

test("without it, and in the authored words, the slides are not there", () => {
  const text = "### Wheels\n\nTwo wheels.\n\nIt stops.\n\nAt the end.\n";
  assert.equal(handoutText(WHEELS), text);
  assert.equal(handoutText(WHEELS, undefined, "authored", WHEEL_VIEWS), text);
});

test("a picture that goes is named by the start of its alt text", () => {
  const views: SlideViews = {
    seen: new Map([
      [
        1,
        [
          seenClick([], {
            pictures: [
              "A wheel.",
              "A small gold watch with an oval face, 1950",
            ],
          }),
          seenClick([]),
        ],
      ],
    ]),
    described: new Map(),
  };
  const text = handoutText([slide("Go", "")], undefined, "described", views);
  assert.ok(
    text.endsWith(
      '[Slide changes: Removes the picture "A wheel". Removes the picture "A small gold watch with an oval face,…".]\n',
    ),
    text,
  );
});

test("the drawings with no description are listed, with their pages' clicks", () => {
  assert.deepEqual(undescribedPages(WHEELS, { kind: "all" }, WHEEL_VIEWS), [
    "Wheels: 3",
  ]);
});

test("handout text that does not fit the slide's clicks is an error", () => {
  const short: SlideViews = {
    seen: new Map([[1, [seenClick(["Wheels"])]]]),
    described: new Map(),
  };
  assert.throws(
    () => handoutText(WHEELS, undefined, "described", short),
    /^Error: Wheels: its handout text has a part at click 1, after its last click, 0/,
  );
});

test("an extract reads only its own slides, by their numbers in the talk", () => {
  assert.deepEqual(
    handoutSlideNumbers(DECK, {
      kind: "sections",
      first: "part two",
      last: "fash",
    }),
    // not the hidden slide, which has no number, or slide 4, the backup
    [5, 6, 7],
  );
});
