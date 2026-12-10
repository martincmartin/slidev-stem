// The post's generator: its links, its order, its stand-ins for the
// server's blocks, and its script's guard.
import assert from "node:assert/strict";
import { test } from "node:test";
import { Script } from "node:vm";
import type { FigureBlock, PageBlock } from "./plan.ts";
import { postContent, postScript, withServerBlocks } from "./post.ts";
import type { FigureHandling, PostOptions } from "./post.ts";

function figure(id: string, alt: string | null = null): FigureBlock {
  return {
    kind: "figure",
    id,
    slide: 1,
    steps: [0],
    play: false,
    alt,
    captions: [],
  };
}

const LIVE: FigureHandling = {
  kind: "live",
  media: { id: 7, url: "https://example.org/still.png" },
  size: { width: 980, height: 552 },
};

const OPTIONS: PostOptions = {
  part: 1,
  deck: "https://example.org/deck/",
  colours: { paper: "#fff", accent: "#00f", muted: "#777" },
  handlingOf: () => LIVE,
  source: "https://example.org/source",
  postOf: (part) => (part === 2 ? "https://blog.example/part-2/" : null),
  embed: "https://example.org/deck/embed/",
};

const PAGE: readonly PageBlock[] = [
  {
    kind: "title",
    text: "The Watch",
    subtitle: "Piece by piece",
  },
  figure("cover-0", "The watch"),
  { kind: "prose", text: "<p>First paragraph.</p>", asides: [] },
  { kind: "heading", id: "escapement", text: "Escapement", history: null },
  {
    kind: "prose",
    text: '<p>See <a href="#escapement">above</a>, <a href="../2/#x">Part 2</a> and <a href="../3/">Part 3</a>.</p>',
    asides: [],
  },
  figure("escapement-1"),
  { kind: "credit", text: "Photo: someone" },
];

test("the title, the subtitle, the date line, the lead figure, then the pause line", () => {
  const { title, content } = postContent(PAGE, OPTIONS);
  assert.equal(title, "The Watch");
  const order = [
    'class="article-subtitle"',
    "<!-- wp:post-date /-->",
    'href="https://example.org/source"',
    'data-article-figure="cover-0"',
    "data-article-pause-all",
    "First paragraph.",
    "<!--more-->",
    'class="article-contents"',
    'id="escapement"',
  ].map((text) => content.indexOf(text));
  assert.ok(
    order.every((at) => at >= 0),
    `all present: ${String(order)}`,
  );
  assert.deepEqual(
    [...order].sort((first, second) => first - second),
    order,
  );
});

test("a link in the part stays, another part's goes to its post or loses its link", () => {
  const { content } = postContent(PAGE, OPTIONS);
  assert.match(content, /<a href="#escapement">above<\/a>/);
  assert.match(
    content,
    /<a href="https:\/\/blog\.example\/part-2\/#x">Part 2<\/a>/,
  );
  // Part 3 has no post: its text stays, its link goes
  assert.match(content, /and Part 3\./);
  assert.doesNotMatch(content, /\.\.\/3\//);
});

test("a relative link to anything but a part's page is an error", () => {
  const page: PageBlock[] = [
    { kind: "title", text: "T", subtitle: null },
    { kind: "prose", text: '<p><a href="../../5">a slide</a></p>', asides: [] },
  ];
  assert.throws(() => postContent(page, OPTIONS), /not a part of the article/);
});

test("a credit after its figure is its caption; the lead still loads at once", () => {
  const { content } = postContent(PAGE, OPTIONS);
  assert.match(
    content,
    /data-article-figure="escapement-1"[^\n]*loading="lazy"[^\n]*<figcaption class="wp-element-caption">Photo: someone<\/figcaption>/,
  );
  assert.doesNotMatch(
    content,
    /data-article-figure="cover-0"[^\n]*loading="lazy"/,
  );
});

test("a figure that is not live is an image block of its still", () => {
  const { content } = postContent(PAGE, {
    ...OPTIONS,
    handlingOf: () => ({ ...LIVE, kind: "image" }),
  });
  assert.match(content, /<!-- wp:image \{"id":7,/);
  assert.doesNotMatch(content, /data-article-figure=/);
});

test("the server's blocks get stand-ins: the date and the category", () => {
  const { content } = postContent(PAGE, OPTIONS);
  const served = withServerBlocks(content, new Date(2026, 0, 1));
  assert.match(served, /<time>January 1, 2026<\/time>/);
  assert.match(
    served,
    /<span class="wp-block-post-terms__prefix">, in <\/span><a href="#" rel="tag">STEM Talks<\/a>/,
  );
  assert.doesNotMatch(served, /<!-- wp:post-(date|terms)/);
});

test("the post's script is JavaScript: its quote fit's source, types stripped", () => {
  const block = postScript("https://example.org/embed/", 1);
  const script = /<script>([\s\S]*)<\/script>/.exec(block)?.[1];
  assert.ok(script !== undefined);
  assert.match(script, /function fitQuotes\(/);
  // compiles, and does not run
  new Script(script);
});

test("the post's script refuses an & (WordPress would break it)", () => {
  assert.match(postScript("https://example.org/embed/", 1), /<script>/);
  assert.throws(
    () => postScript("https://example.org/embed/?a=1&b=2", 1),
    /has an "&"/,
  );
});
