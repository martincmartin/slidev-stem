// What the post tool takes for a change to a figure since its deck was frozen.

import assert from "node:assert/strict";
import { test } from "node:test";
import type { FigureBlock } from "../addons/article/plan.ts";
import type { DeckSlide } from "../watch/deck.ts";
import { figureDrift } from "./draft.ts";

const FIGURE: FigureBlock = {
  kind: "figure",
  id: "gears-1",
  slide: 1,
  steps: [1],
  play: true,
  alt: "Two gears.",
  captions: [null],
};

function slide(frontmatter: Record<string, unknown>): DeckSlide {
  return { title: "Gears", frontmatter, content: "", note: "" };
}

test("a slide's setting is a drift only if a figure draws it", () => {
  const frozen = { art: "all", article: { 1: { speedUp: 120 } } };
  const drift = (settings: Record<string, unknown>) =>
    figureDrift(
      [FIGURE],
      [slide({ ...frozen, ...settings })],
      [FIGURE],
      [slide(frozen)],
    );
  assert.deepEqual(drift({ handoutPages: [1], articleTitle: "Two Gears" }), []);
  assert.deepEqual(drift({ art: "gears" }), ["gears-1"]);
  assert.deepEqual(drift({ article: { 1: { speedUp: 1440 } } }), ["gears-1"]);
});

test("a figure with another slide number, and a new one, are drifts", () => {
  const slides = [slide({ art: "all" }), slide({ art: "all" })];
  const moved = { ...FIGURE, slide: 2 };
  const added = { ...FIGURE, id: "gears-2" };
  assert.deepEqual(figureDrift([moved, added], slides, [FIGURE], slides), [
    "gears-1",
    "gears-2",
  ]);
});
