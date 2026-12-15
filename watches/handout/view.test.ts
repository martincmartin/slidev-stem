import assert from "node:assert/strict";
import { test } from "node:test";
import { matchingRows, opensChooser, stepOf } from "./view.ts";
import type { ChooserRow, KeyPress } from "./view.ts";

function press(key: string, keys: Partial<KeyPress> = {}): KeyPress {
  return {
    key,
    shiftKey: false,
    metaKey: false,
    ctrlKey: false,
    altKey: false,
    target: null,
    ...keys,
  };
}

test("the keys step the deck as the deck's own do", () => {
  assert.equal(stepOf(press(" ")), "next");
  assert.equal(stepOf(press(" ", { shiftKey: true })), "prev");
  assert.equal(stepOf(press("ArrowRight")), "next");
  assert.equal(stepOf(press("ArrowRight", { shiftKey: true })), "nextSlide");
  assert.equal(stepOf(press("ArrowLeft", { shiftKey: true })), "prevSlide");
  assert.equal(stepOf(press("ArrowUp")), "prevSlide");
  assert.equal(stepOf(press("ArrowRight", { metaKey: true })), undefined);
  assert.equal(stepOf(press("x")), undefined);
});

test("o, ` and g open the chooser, but not in a field", () => {
  assert.ok(opensChooser(press("o")));
  assert.ok(opensChooser(press("`")));
  assert.ok(opensChooser(press("g")));
  assert.ok(!opensChooser(press("O", { shiftKey: true })));
  assert.ok(!opensChooser(press("o", { ctrlKey: true })));
  assert.ok(!opensChooser(press("o", { target: { tagName: "INPUT" } })));
});

test("a query names slides by number or by the words of their title", () => {
  const rows: ChooserRow[] = [
    { no: 2, title: "Mechanical Marvels", note: "", problem: false },
    { no: 12, title: "The Escapement", note: "", problem: false },
    { no: 27, title: "Women's Fashion", note: "", problem: false },
  ];
  const nos = (query: string) => matchingRows(rows, query).map((row) => row.no);
  assert.deepEqual(nos(""), [2, 12, 27]);
  assert.deepEqual(nos("2"), [2, 27]);
  assert.deepEqual(nos(" 27 "), [27]);
  assert.deepEqual(nos("fashion WOMEN"), [27]);
  assert.deepEqual(nos("es"), [12]);
  assert.deepEqual(nos("clock"), []);
});
