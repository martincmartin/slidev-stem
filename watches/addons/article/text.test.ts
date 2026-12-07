import assert from "node:assert/strict";
import { test } from "node:test";
import type { FigureBlock, PageBlock } from "./plan.ts";
import { articleMarkdown, pageWords, wordCount } from "./text.ts";
import type { ArticleWords } from "./text.ts";

/** The words that say what each block is, with `controls` for each figure. */
function described(controls: readonly string[] = []): ArticleWords {
  return { kind: "described", controlsOf: () => controls };
}

const AUTHORED: ArticleWords = { kind: "authored" };

function figure(overrides: Partial<FigureBlock> = {}): FigureBlock {
  return {
    kind: "figure",
    id: "gears-4",
    slide: 1,
    steps: [4],
    play: false,
    alt: "Two gears, turning.",
    captions: [null],
    ...overrides,
  };
}

test("headings, history lines, prose and asides, each after its paragraph", () => {
  const page: PageBlock[] = [
    {
      kind: "title",
      text: "Marvels",
      series: "Watches",
      eyebrow: "PART 1",
      subtitle: "Piece by piece",
    },
    { kind: "part", id: "a", eyebrow: "PART 2", text: "The World" },
    { kind: "heading", id: "b", text: "Gears", history: "c. 1670" },
    {
      kind: "prose",
      text: "A _pinion_ drives it.\n",
      asides: [
        { title: "Why?", text: "Because.\n\nAnd so." },
        { title: "How?", text: "So." },
      ],
    },
    { kind: "prose", text: "Then the hand.", asides: [] },
  ];
  assert.equal(
    articleMarkdown(page, described()),
    [
      "_Watches · PART 1_",
      "# Marvels",
      "_Piece by piece_",
      "## PART 2: The World",
      "### Gears",
      "_c. 1670_",
      "A _pinion_ drives it.",
      "> **Aside: Why?**\n>\n> Because.\n>\n> And so.",
      "> **Aside: How?**\n>\n> So.",
      "Then the hand.",
    ].join("\n\n") + "\n",
  );
});

test("a pull quote keeps its lines, with Markdown's line breaks", () => {
  assert.equal(
    articleMarkdown(
      [
        {
          kind: "quote",
          classes: ["script-1714"],
          lines: ["By a Ship,", "no Watch."],
        },
      ],
      described(),
    ),
    "> By a Ship,\\\n> no Watch.\n",
  );
});

test("a figure is its alt text, its steps and its controls", () => {
  assert.equal(
    articleMarkdown([figure()], described(["a slider"])),
    "[Figure: Two gears, turning. Controls: a slider.]\n",
  );
  assert.equal(
    articleMarkdown(
      [figure({ steps: [2, 3], captions: [null, null] })],
      described(),
    ),
    "[Figure: Two gears, turning. The reader steps through it, in 2 steps.]\n",
  );
  assert.equal(
    articleMarkdown([figure({ alt: null })], described()),
    "[Figure: (no alt text)]\n",
  );
});

test("a playing figure's captions follow it, once each", () => {
  const playing = figure({
    steps: [0, 1, 2],
    play: true,
    captions: ["The barrel.", "The barrel.", "The wheel."],
  });
  assert.equal(
    articleMarkdown([playing], described()),
    [
      "[Figure: Two gears, turning. It plays by itself, in 3 steps, with a caption at each.]",
      "> **Caption, step 1:** The barrel.",
      "> **Caption, step 3:** The wheel.",
    ].join("\n\n") + "\n",
  );
});

test("the authored text has no words that the export adds", () => {
  const page: PageBlock[] = [
    { kind: "heading", id: "b", text: "Gears", history: "c. 1670" },
    {
      kind: "prose",
      text: "A _pinion_ drives it.",
      asides: [{ title: "Why?", text: "Because." }],
    },
    figure({
      steps: [0, 1, 2],
      play: true,
      captions: ["The barrel.", "The barrel.", null],
    }),
    figure({ alt: null, steps: [3, 4], captions: [null, null] }),
    { kind: "credit", text: "Photo: A. Maker, CC BY 4.0" },
  ];
  assert.equal(
    articleMarkdown(page, AUTHORED),
    [
      "### Gears",
      "_c. 1670_",
      "A _pinion_ drives it.",
      "> **Why?**\n>\n> Because.",
      "> The barrel.",
    ].join("\n\n") + "\n",
  );
});

test("a word has a letter or a digit; a link counts as its text", () => {
  assert.equal(
    wordCount("It's 99.99% — _so_ [Bartosz's page](https://x.y/a b)."),
    5,
  );
  assert.equal(wordCount("<br> | --- |\n"), 0);
});

test("the words a reader reads, with the asides apart", () => {
  const page: PageBlock[] = [
    {
      kind: "title",
      text: "Marvels",
      series: "Watches",
      eyebrow: "PART 1",
      subtitle: "Piece by piece",
    },
    { kind: "heading", id: "b", text: "Gears", history: "c. 1670" },
    {
      kind: "prose",
      text: "A pinion drives it.",
      asides: [{ title: "Why?", text: "Because it does." }],
    },
    { kind: "quote", classes: [], lines: ["Tick,", "tock."] },
    { kind: "credit", text: "Photo: someone, CC BY" },
    figure({
      steps: [0, 1, 2],
      play: true,
      captions: ["The barrel.", "The barrel.", "The wheel."],
    }),
  ];
  // the title and subtitle 4, the heading and history 3, the prose 4, the
  // quote 2, the captions 4; not the series, the credit or the alt text
  assert.deepEqual(pageWords(page), { body: 17, asides: 4 });
});
