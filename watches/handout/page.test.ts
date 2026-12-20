// A page of the handout: its size, and its HTML.

import assert from "node:assert/strict";
import { test } from "node:test";
import {
  CANVAS,
  PAGE,
  COLUMN_HEIGHT,
  columnHtml,
  deckHead,
  pageHtml,
  printedSize,
  printedSlidePath,
  slidelessPage,
} from "./page.ts";

test("the column is under the slide, at least 60% of its height, on a page 8.5 in wide", () => {
  assert.deepEqual(CANVAS, { width: 980, height: 552 });
  assert.equal(COLUMN_HEIGHT, 331);
  assert.deepEqual(PAGE, { width: 980, height: 883 });
  const printed = printedSize(PAGE.height);
  assert.equal(printed.width, "8.5in");
  assert.ok(Math.abs(Number.parseFloat(printed.height) - 7.6587) < 1e-4);
  // a square page prints square
  assert.deepEqual(printedSize(980), { width: "8.5in", height: "8.5in" });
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
    captions: [],
    earlier: [{ clicks: 0, markdown: "- Old" }],
    newest: [{ clicks: 2, markdown: "- New" }],
  });
  assert.match(html, /<html lang="en" class="palette-ledger">/);
  assert.doesNotMatch(html, /<div class="handout-captions">/);
  assert.match(html, /src="\/26\?print=clicks&amp;clicks=2"/);
  assert.match(
    html,
    /<div class="handout-earlier"><ul>\n<li>Old<\/li>\n<\/ul>\n<\/div><div class="handout-newest"><ul>\n<li>New<\/li>/,
  );
});

test("the captions are one row, over the text", () => {
  const html = columnHtml({
    captions: [
      { clicks: 0, markdown: "Left" },
      { clicks: 1, markdown: "[Right](https://example.org)" },
    ],
    earlier: [],
    newest: [{ clicks: 0, markdown: "Text" }],
  });
  assert.match(
    html,
    /^<div class="handout-captions"><div class="handout-caption"><p>Left<\/p>\n<\/div><div class="handout-caption"><p><a href="https:\/\/example\.org">Right<\/a><\/p>\n<\/div><\/div><div class="handout-newest"><p>Text/,
  );
});

test("the dev server's page has an empty box for its slide", () => {
  const html = slidelessPage({
    captions: [],
    earlier: [],
    newest: [{ clicks: 0, markdown: "One" }],
  });
  assert.match(html, /<div class="handout-slide"><\/div>/);
  assert.doesNotMatch(html, /<iframe/);
  assert.match(html, /<p>One<\/p>/);
});
