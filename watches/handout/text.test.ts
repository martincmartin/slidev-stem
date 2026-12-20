// The handout text: its comment, its parts, the slides of a part, and the
// column of each click.

import assert from "node:assert/strict";
import { test } from "node:test";
import {
  columnAt,
  handoutCommentText,
  handoutInput,
  handoutSlides,
  lateParts,
  mergedPage,
  pageClicks,
  pageOf,
  pagesEndAt,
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
    parseHandoutText("- First\n\n[click]\n\n[click:2]\n- Fourth\n- Fifth")
      .parts,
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

test("a [!credit] block is a caption, not text, at its click", () => {
  assert.deepEqual(
    parseHandoutText(
      "> [!credit]\n> Left, by\n> someone.\n\n> [!credit]\n> Right.\n\n- First\n\n[click]\n\n> [!credit]\n> Alone.",
    ),
    {
      parts: [{ clicks: 0, markdown: "- First" }],
      captions: [
        { clicks: 0, markdown: "Left, by\nsomeone." },
        { clicks: 0, markdown: "Right." },
        { clicks: 1, markdown: "Alone." },
      ],
    },
  );
});

test("a caption written wrong is an error, not prose", () => {
  for (const [text, message] of [
    ["> [!credits]\n> Someone.", /not a caption: \[!credits\]/],
    ["> [!credit] Someone.", /not a caption: \[!credit\]/],
    ["> [!credit]\n> One.\n> [!credit]\n> Two.", /not a caption: \[!credit\]/],
    ["> [!credit]\n\nSomeone.", /a caption with no text/],
  ] as const) {
    assert.throws(() => parseHandoutText(text), { message });
  }
});

test("captions add up, and do not change which part is newest", () => {
  const text = { clicks: 0, markdown: "- Text" };
  const [left, right] = [0, 1].map((clicks) => ({
    clicks,
    markdown: `Photo ${String(clicks)}`,
  }));
  assert.ok(left && right);
  const slide = {
    parts: [text],
    captions: [left, right],
    replaces: false,
    pages: null,
  };
  assert.deepEqual(slideColumns(slide), [
    { click: 0, column: { captions: [left], earlier: [], newest: [text] } },
    {
      click: 1,
      column: { captions: [left, right], earlier: [], newest: [text] },
    },
  ]);
  assert.deepEqual(lateParts(slide, 0), [right]);
});

test("where the parts replace each other, so do the captions", () => {
  const first = { clicks: 0, markdown: "- First" };
  const second = { clicks: 2, markdown: "- Second" };
  const photo = { clicks: 0, markdown: "Photo" };
  const slide = {
    parts: [first, second],
    captions: [photo],
    replaces: true,
    pages: null,
  };
  assert.deepEqual(columnAt(slide, 1).captions, [photo]);
  // a part with no caption of its own: the earlier photo may be gone
  assert.deepEqual(columnAt(slide, 2).captions, []);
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
  const adds = {
    parts: [first, second],
    captions: [],
    replaces: false,
    pages: null,
  };
  assert.deepEqual(columnAt(adds, 0), {
    captions: [],
    earlier: [],
    newest: [first],
  });
  assert.deepEqual(columnAt(adds, 1), {
    captions: [],
    earlier: [],
    newest: [first],
  });
  assert.deepEqual(columnAt(adds, 2), {
    captions: [],
    earlier: [first],
    newest: [second],
  });
  assert.deepEqual(
    columnAt(
      { parts: [second], captions: [], replaces: false, pages: null },
      1,
    ),
    {
      captions: [],
      earlier: [],
      newest: [],
    },
  );
});

test("a slide whose parts replace each other shows only the newest", () => {
  const first = { clicks: 0, markdown: "- First" };
  const second = { clicks: 2, markdown: "- Second" };
  const replaces = {
    parts: [first, second],
    captions: [],
    replaces: true,
    pages: null,
  };
  assert.deepEqual(columnAt(replaces, 1), {
    captions: [],
    earlier: [],
    newest: [first],
  });
  assert.deepEqual(columnAt(replaces, 2), {
    captions: [],
    earlier: [],
    newest: [second],
  });
  assert.deepEqual(columnAt(replaces, 5), {
    captions: [],
    earlier: [],
    newest: [second],
  });
});

test("handoutPages: a page shows the clicks since the page before it, its parts newest", () => {
  const first = { clicks: 0, markdown: "- First" };
  const second = { clicks: 2, markdown: "- Second" };
  const third = { clicks: 3, markdown: "- Third" };
  const fourth = { clicks: 5, markdown: "- Fourth" };
  const parts = [first, second, third, fourth];
  const runs = { parts, captions: [], replaces: false, pages: [3, 6] };
  assert.deepEqual(pageOf(runs, 0), { first: 0, last: 3 });
  assert.deepEqual(pageOf(runs, 3), { first: 0, last: 3 });
  assert.deepEqual(pageOf(runs, 4), { first: 4, last: 6 });
  assert.deepEqual(pageOf(runs, 7), { first: 7, last: 7 });
  assert.equal(mergedPage(runs, 1), true);
  assert.equal(mergedPage({ pages: [0, 2] }, 0), false);
  assert.equal(mergedPage({ pages: null }, 2), false);
  assert.deepEqual(columnAt(runs, 2), {
    captions: [],
    earlier: [],
    newest: [first, second],
  });
  assert.deepEqual(columnAt(runs, 3), {
    captions: [],
    earlier: [],
    newest: [first, second, third],
  });
  assert.deepEqual(columnAt(runs, 6), {
    captions: [],
    earlier: [first, second, third],
    newest: [fourth],
  });
  // a page whose clicks have no part keeps the last part newest
  assert.deepEqual(
    columnAt({ parts, captions: [], replaces: false, pages: [3, 4] }, 4),
    {
      captions: [],
      earlier: [first, second],
      newest: [third],
    },
  );
  assert.deepEqual(columnAt({ ...runs, replaces: true }, 6), {
    captions: [],
    earlier: [],
    newest: [fourth],
  });
  assert.deepEqual(slideColumns(runs), [
    {
      click: 3,
      column: { captions: [], earlier: [], newest: [first, second, third] },
    },
    {
      click: 6,
      column: {
        captions: [],
        earlier: [first, second, third],
        newest: [fourth],
      },
    },
  ]);
  assert.deepEqual(
    slideColumns({
      parts: [fourth],
      captions: [],
      replaces: false,
      pages: [3, 6],
    }),
    [{ click: 6, column: { captions: [], earlier: [], newest: [fourth] } }],
  );
  assert.deepEqual(pageClicks(runs, 6), [3, 6]);
  assert.deepEqual(pageClicks({ pages: null }, 3), [0, 1, 2, 3]);
  assert.equal(pagesEndAt(runs, 6), true);
  assert.equal(pagesEndAt(runs, 7), false);
  assert.equal(pagesEndAt({ pages: null }, 7), true);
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

test("handoutPages is a list of clicks in order, null when it is not there", () => {
  const [each, runs] = handoutSlides(
    [slide(1), slide(2, { handoutPages: [0, 4, 6] })],
    1,
  );
  assert.equal(each?.pages, null);
  assert.deepEqual(runs?.pages, [0, 4, 6]);
  for (const wrong of [[], [4, 4], [6, 4], [-1], [1.5], ["4"], 4, true]) {
    assert.throws(() => handoutSlides([slide(9, { handoutPages: wrong })], 1), {
      message: /slide 9: handoutPages must be a list of clicks/,
    });
  }
});

test("a slide's columns: one for each click that has a part, from its first click", () => {
  const first = { clicks: 0, markdown: "- First" };
  const second = { clicks: 2, markdown: "- Second" };
  const third = { clicks: 2, markdown: "- Third" };
  const adds = {
    parts: [first, second, third],
    captions: [],
    replaces: false,
    pages: null,
  };
  assert.deepEqual(slideColumns(adds), [
    { click: 0, column: { captions: [], earlier: [], newest: [first] } },
    {
      click: 2,
      column: { captions: [], earlier: [first], newest: [second, third] },
    },
  ]);
  assert.deepEqual(
    slideColumns({ parts: [], captions: [], replaces: false, pages: null }),
    [],
  );
});
