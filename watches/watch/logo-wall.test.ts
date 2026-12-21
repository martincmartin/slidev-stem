import assert from "node:assert/strict";
import { test } from "node:test";
import { logoSize } from "./logo-wall.ts";

const SIZE = { area: 4000, maxHeight: 60 };

test("logos of different shapes cover the same area", () => {
  const wordmark = logoSize(10, SIZE);
  const badge = logoSize(2, SIZE);
  assert.ok(Math.abs(wordmark.width * wordmark.height - 4000) < 1e-9);
  assert.ok(Math.abs(badge.width * badge.height - 4000) < 1e-9);
  assert.ok(Math.abs(wordmark.width / wordmark.height - 10) < 1e-9);
});

test("a tall logo stops at the height limit, and keeps its shape", () => {
  const square = logoSize(1, SIZE);
  assert.equal(square.height, 60);
  assert.equal(square.width, 60);
});

test("a wrong aspect or size throws", () => {
  assert.throws(() => logoSize(0, SIZE));
  assert.throws(() => logoSize(Number.NaN, SIZE));
  assert.throws(() => logoSize(2, { area: 0, maxHeight: 60 }));
});
