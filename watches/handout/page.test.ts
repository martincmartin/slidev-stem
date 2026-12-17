// A page of the handout: its size, and its HTML.

import assert from "node:assert/strict";
import { test } from "node:test";
import {
  CANVAS,
  PAGE,
  PRINTED,
  COLUMN_HEIGHT,
  columnsHtml,
  deckHead,
  pageHtml,
  printedSlidePath,
} from "./page.ts";

test("the column is under the slide, 60% of its height, on a page 8.5 in wide", () => {
  assert.deepEqual(CANVAS, { width: 980, height: 552 });
  assert.equal(COLUMN_HEIGHT, 331);
  assert.deepEqual(PAGE, { width: 980, height: 883 });
  assert.equal(PRINTED.width, "8.5in");
  assert.ok(Math.abs(Number.parseFloat(PRINTED.height) - 7.6587) < 1e-4);
});

const INDEX = `<!DOCTYPE html>
<html lang="en" class="palette-ledger">
<head>
<link rel="modulepreload" crossorigin href="/assets/a.js">
<link rel="stylesheet" crossorigin href="/assets/modules/shiki.css">
<link rel="stylesheet" crossorigin href="/assets/index.css">
</head>`;

test("a page takes the deck's style sheets and its palette's class", () => {
  assert.deepEqual(deckHead(INDEX), {
    links: [
      '<link rel="stylesheet" crossorigin href="/assets/modules/shiki.css">',
      '<link rel="stylesheet" crossorigin href="/assets/index.css">',
    ],
    htmlClass: "palette-ledger",
  });
  assert.throws(() => deckHead("<html><head></head>"), {
    message: /no style sheet/,
  });
});

test("a page holds the printed slide and the column, the newest part last", () => {
  const html = pageHtml(deckHead(INDEX), printedSlidePath(26, 2), {
    earlier: [{ clicks: 0, markdown: "- Old" }],
    newest: [{ clicks: 2, markdown: "- New" }],
  });
  assert.match(html, /<html lang="en" class="palette-ledger">/);
  assert.match(html, /src="\/26\?print=clicks&amp;clicks=2"/);
  assert.match(
    html,
    /<div class="handout-earlier"><ul>\n<li>Old<\/li>\n<\/ul>\n<\/div><div class="handout-newest"><ul>\n<li>New<\/li>/,
  );
});

test("a check's document lays out each column on a page with an empty slide", () => {
  const html = columnsHtml(deckHead(INDEX), [
    { earlier: [], newest: [{ clicks: 0, markdown: "One" }] },
    { earlier: [], newest: [{ clicks: 1, markdown: "Two" }] },
  ]);
  assert.equal(
    html.match(/<div class="slidev-layout handout-page">/g)?.length,
    2,
  );
  assert.equal(html.match(/<div class="handout-slide"><\/div>/g)?.length, 2);
  assert.doesNotMatch(html, /<iframe/);
  assert.match(html, /<p>One<\/p>[\s\S]*<p>Two<\/p>/);
});
