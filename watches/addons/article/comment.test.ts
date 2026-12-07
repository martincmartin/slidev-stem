// The article comment: its parts, its figure markers, its asides and its
// pull quotes.

import assert from "node:assert/strict";
import { test } from "node:test";
import {
  noteIsArticleText,
  articleCommentText,
  parseArticleText,
} from "./comment.ts";

test("the comment's text is found, and other comments are not it", () => {
  const content = "# Title\n\n<!--\na note\n-->\n<!-- article\nSaid.\n-->\n";
  assert.equal(articleCommentText(content), "Said.\n");
  assert.equal(articleCommentText("# Title\n<!--\nnote\n-->"), null);
  assert.equal(articleCommentText("<!-- Article\nSaid.\n-->"), "Said.\n");
});

test("a note that is the article text is found: the comment was the last", () => {
  assert.equal(noteIsArticleText("article\nSaid.\n"), true);
  assert.equal(noteIsArticleText(" article\nSaid."), true);
  assert.equal(noteIsArticleText("ARTICLE\nSaid."), true);
  assert.equal(noteIsArticleText("A cue about the article text.\n"), false);
});

test("[click] splits the article text into parts, as in the notes", () => {
  const parts = parseArticleText(
    "First.\n\n[click] Second.\n\n[click:2] Fourth.",
  );
  assert.deepEqual(
    parts.map((part) => part.clicks),
    [0, 1, 3],
  );
  assert.deepEqual(parts[1]?.blocks, [{ kind: "prose", markdown: "Second." }]);
});

test("an empty part is left out", () => {
  const parts = parseArticleText("[click] After the first click.");
  assert.deepEqual(
    parts.map((part) => part.clicks),
    [1],
  );
});

test("a figure marker stays in its place in the prose", () => {
  const [part] = parseArticleText(
    "Before.\n[figure: The wheel, spinning.]\nAfter.",
  );
  assert.deepEqual(part?.blocks, [
    { kind: "prose", markdown: "Before." },
    {
      kind: "figure",
      from: null,
      to: null,
      play: false,
      alt: "The wheel, spinning.",
    },
    { kind: "prose", markdown: "After." },
  ]);
});

test("a figure can show a range of clicks, and play them", () => {
  const [steps] = parseArticleText("[figure 2-3]");
  assert.deepEqual(steps?.blocks, [
    { kind: "figure", from: 2, to: 3, play: false, alt: null },
  ]);
  const [plays] = parseArticleText("[figure 0-8 play: The tour.]");
  assert.deepEqual(plays?.blocks, [
    { kind: "figure", from: 0, to: 8, play: true, alt: "The tour." },
  ]);
  const [one] = parseArticleText("[figure 4]");
  assert.deepEqual(one?.blocks, [
    { kind: "figure", from: 4, to: 4, play: false, alt: null },
  ]);
});

test("[endcaptions] stays in its place, as a marker", () => {
  const [part] = parseArticleText(
    "Last stop. [endcaptions]\n\nAfter the tour.",
  );
  assert.deepEqual(part?.blocks, [
    { kind: "prose", markdown: "Last stop." },
    { kind: "endcaptions" },
    { kind: "prose", markdown: "After the tour." },
  ]);
});

test("a marker's case does not matter", () => {
  const [first, second] = parseArticleText(
    "[Figure 4: The barrel.] Last stop. [ENDCAPTIONS]\n[Click][NoFigure]",
  );
  assert.ok(first && second);
  assert.deepEqual(first.blocks, [
    { kind: "figure", from: 4, to: 4, play: false, alt: "The barrel." },
    { kind: "prose", markdown: "Last stop." },
    { kind: "endcaptions" },
  ]);
  assert.equal(second.clicks, 1);
  assert.equal(second.noFigure, true);
  const [plays] = parseArticleText("[FIGURE 0-8 Play]");
  assert.deepEqual(plays?.blocks, [
    { kind: "figure", from: 0, to: 8, play: true, alt: null },
  ]);
});

test("a bracket that starts with a marker's word but is not a marker is an error", () => {
  for (const text of [
    "[click 2] Said.",
    "Said. [figure two]",
    "[ figure: The wheel.]",
    "[figure 2-3 plays]",
    "Said. [NoFigure here]",
    "[figure: The wheel.",
  ]) {
    assert.throws(() => parseArticleText(text), /not a marker/, text);
  }
  // a word that only starts like a marker's is prose
  const [part] = parseArticleText("The [figures] and [clicks] stay.");
  assert.deepEqual(part?.blocks, [
    { kind: "prose", markdown: "The [figures] and [clicks] stay." },
  ]);
});

test("a range that runs backward is an error", () => {
  assert.throws(() => parseArticleText("[figure 3-2]"), /runs backward/);
});

test("[nofigure] marks the part, and keeps it with no text", () => {
  const [first, second] = parseArticleText(
    "Said. [nofigure]\n[click][nofigure]",
  );
  assert.ok(first && second);
  assert.equal(first.noFigure, true);
  assert.deepEqual(first.blocks, [{ kind: "prose", markdown: "Said." }]);
  assert.equal(second.noFigure, true);
  assert.equal(second.clicks, 1);
});

test("prose is a block for each paragraph; a table or a list stays whole", () => {
  const [part] = parseArticleText(
    "One\nline.\n\nTwo.\n\n| a | b |\n| - | - |\n| 1 | 2 |\n\n- x\n\n- y\n\n  more",
  );
  assert.deepEqual(part?.blocks, [
    { kind: "prose", markdown: "One\nline." },
    { kind: "prose", markdown: "Two." },
    { kind: "prose", markdown: "| a | b |\n| - | - |\n| 1 | 2 |" },
    { kind: "prose", markdown: "- x\n\n- y\n\n  more" },
  ]);
});

test("text outside every paragraph, such as a link's definition, is an error", () => {
  assert.throws(
    () =>
      parseArticleText(
        "See [the wheel][wheel].\n\n[wheel]: https://example.com",
      ),
    /not in a paragraph: \[wheel\]:/,
  );
});

test("a quote block that starts [!aside] is an aside, with its title", () => {
  const [part] = parseArticleText(
    "Prose.\n\n> [!aside] Why a wheel?\n> Mass at the rim.\n> It counts most.\n\nMore prose.",
  );
  assert.deepEqual(part?.blocks, [
    { kind: "prose", markdown: "Prose." },
    {
      kind: "aside",
      title: "Why a wheel?",
      markdown: "Mass at the rim.\nIt counts most.",
    },
    { kind: "prose", markdown: "More prose." },
  ]);
});

test("a quote block that starts [!quote] is a pull quote, a line for each line", () => {
  const [part] = parseArticleText(
    "But:\n\n> [!quote script-1714 large]\n> by reason of a Ship,\n>   such a Watch.\n\nMore prose.",
  );
  assert.deepEqual(part?.blocks, [
    { kind: "prose", markdown: "But:" },
    {
      kind: "quote",
      classes: ["script-1714", "large"],
      lines: ["by reason of a Ship,", "such a Watch."],
    },
    { kind: "prose", markdown: "More prose." },
  ]);
  const [plain] = parseArticleText("> [!quote]\n> Words.");
  assert.deepEqual(plain?.blocks, [
    { kind: "quote", classes: [], lines: ["Words."] },
  ]);
});

test("an ordinary quote block stays prose", () => {
  const [part] = parseArticleText("> A quotation.");
  assert.deepEqual(part?.blocks, [
    { kind: "prose", markdown: "> A quotation." },
  ]);
});

test("a quote block that starts [!credit] is a photo's credit", () => {
  const [part] = parseArticleText(
    "[figure: A photo.]\n\n> [!credit]\n> Photo by [someone](https://example.org).\n\nProse.",
  );
  assert.deepEqual(part?.blocks.slice(1), [
    { kind: "credit", markdown: "Photo by [someone](https://example.org)." },
    { kind: "prose", markdown: "Prose." },
  ]);
});
