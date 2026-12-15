// The handout text: its comment, its parts, the slides of a part, and the
// column of each click.

import assert from "node:assert/strict";
import { test } from "node:test";
import {
  columnAt,
  handoutCommentText,
  handoutInput,
  handoutSlides,
  slideColumns,
  noteIsHandoutText,
  parseHandoutText,
  partHtml,
} from "./text.ts";
import type { HandoutSlideInput } from "./text.ts";

test("the comment's text is found, in any case, and other comments are not it", () => {
  const content =
    "# Title\n\n<!-- article\nProse.\n-->\n<!-- handout\n- A point\n-->\n<!--\nnote\n-->";
  assert.equal(handoutCommentText(content), "- A point\n");
  assert.equal(
    handoutCommentText("<!-- Handout\n- A point\n-->"),
    "- A point\n",
  );
  assert.equal(handoutCommentText("# Title\n<!--\nnote\n-->"), null);
});

test("a note that is the handout text is found: the comment was the last", () => {
  assert.equal(noteIsHandoutText("handout\n- A point\n"), true);
  assert.equal(noteIsHandoutText(" HANDOUT\n- A point"), true);
  assert.equal(noteIsHandoutText("A cue about the handout.\n"), false);
});

test("[click] splits the handout text into parts, and empty parts go", () => {
  assert.deepEqual(
    parseHandoutText("- First\n\n[click]\n\n[click:2]\n- Fourth\n- Fifth"),
    [
      { clicks: 0, markdown: "- First" },
      { clicks: 3, markdown: "- Fourth\n- Fifth" },
    ],
  );
});

test("a click marker written wrong is an error, not prose", () => {
  assert.throws(() => parseHandoutText("- First\n[click 2]\n- Third"), {
    message: /not a marker: \[click 2\]/,
  });
});

test("a part is Markdown with the typographer, as the article's", () => {
  assert.equal(
    partHtml({ clicks: 0, markdown: "- 4--6 _wheels_" }),
    "<ul>\n<li>4–6 <em>wheels</em></li>\n</ul>\n",
  );
});

test("the column: the parts so far, the newest those of the last click with a part", () => {
  const first = { clicks: 0, markdown: "- First" };
  const second = { clicks: 2, markdown: "- Second" };
  const adds = { parts: [first, second], replaces: false };
  assert.deepEqual(columnAt(adds, 0), { earlier: [], newest: [first] });
  assert.deepEqual(columnAt(adds, 1), { earlier: [], newest: [first] });
  assert.deepEqual(columnAt(adds, 2), { earlier: [first], newest: [second] });
  assert.deepEqual(columnAt({ parts: [second], replaces: false }, 1), {
    earlier: [],
    newest: [],
  });
});

test("a slide whose parts replace each other shows only the newest", () => {
  const first = { clicks: 0, markdown: "- First" };
  const second = { clicks: 2, markdown: "- Second" };
  const replaces = { parts: [first, second], replaces: true };
  assert.deepEqual(columnAt(replaces, 1), { earlier: [], newest: [first] });
  assert.deepEqual(columnAt(replaces, 2), { earlier: [], newest: [second] });
  assert.deepEqual(columnAt(replaces, 5), { earlier: [], newest: [second] });
});

function slide(
  no: number,
  frontmatter: Record<string, unknown> = {},
  content = "",
): HandoutSlideInput {
  return handoutInput({
    no,
    title: `Slide ${String(no)}`,
    frontmatter,
    content,
  });
}

const SECTION = { layout: "section" };

test("the talk is every slide not hidden; a part runs from its section to the next, the cover in part 1", () => {
  const slides = [
    slide(1, { layout: "cover" }),
    slide(2, SECTION),
    slide(3),
    slide(4, SECTION),
    slide(5),
    slide(6, { handoutHidden: true }),
  ];
  const numbers = (part: number | null) =>
    handoutSlides(slides, part).map((each) => each.no);
  assert.deepEqual(numbers(null), [1, 2, 3, 4, 5]);
  assert.deepEqual(numbers(1), [1, 2, 3]);
  assert.deepEqual(numbers(2), [4, 5]);
  assert.throws(() => handoutSlides(slides, 3), { message: /no part 3/ });
  assert.throws(() => handoutSlides(slides, 0), { message: /no part 0/ });
});

test("a talk that starts with its section has it in part 1", () => {
  const slides = [slide(1, SECTION), slide(2), slide(3, SECTION)];
  assert.deepEqual(
    handoutSlides(slides, 1).map((each) => each.no),
    [1, 2],
  );
});

test("a slide's parts come from its comment; an error names the slide", () => {
  const [found] = handoutSlides(
    [slide(1, {}, "# One\n<!-- handout\n- A point\n-->")],
    1,
  );
  assert.deepEqual(found?.parts, [{ clicks: 0, markdown: "- A point" }]);
  assert.throws(
    () => handoutSlides([slide(7, {}, "<!-- handout\n[click 2]\n-->")], 1),
    { message: /^slide 7: handout text: not a marker/ },
  );
  assert.throws(() => handoutSlides([slide(8, { handoutHidden: "yes" })], 1), {
    message: /slide 8: handoutHidden must be true or false/,
  });
});

test("handoutReplaces is a flag, false when it is not there", () => {
  const [adds, replaces] = handoutSlides(
    [slide(1), slide(2, { handoutReplaces: true })],
    1,
  );
  assert.equal(adds?.replaces, false);
  assert.equal(replaces?.replaces, true);
  assert.throws(() => handoutSlides([slide(9, { handoutReplaces: 1 })], 1), {
    message: /slide 9: handoutReplaces must be true or false/,
  });
});

test("a slide's columns: one for each click that has a part, from its first click", () => {
  const first = { clicks: 0, markdown: "- First" };
  const second = { clicks: 2, markdown: "- Second" };
  const third = { clicks: 2, markdown: "- Third" };
  const adds = { parts: [first, second, third], replaces: false };
  assert.deepEqual(slideColumns(adds), [
    { click: 0, column: { earlier: [], newest: [first] } },
    { click: 2, column: { earlier: [first], newest: [second, third] } },
  ]);
  assert.deepEqual(slideColumns({ parts: [], replaces: false }), []);
});
