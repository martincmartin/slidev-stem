// The talk's handout text, as slides.md holds it: no slide's last comment is
// it, and each part's parses. Each part's click is checked against the
// slide's clicks only when the handout is made (pdf.ts): Slidev counts them
// as it draws the slide.

import assert from "node:assert/strict";
import { test } from "node:test";
import { shownSlides } from "../watch/article-text.ts";
import { deckSlides } from "../watch/deck.ts";
import {
  handoutInput,
  handoutSlides,
  noteIsHandoutText,
  numbered,
  partCount,
} from "./text.ts";

test("no slide's handout text is its last comment, which Slidev shows as its note", async () => {
  for (const { title, note } of await deckSlides()) {
    assert.ok(
      !noteIsHandoutText(note),
      `${title}: the handout text is the last comment`,
    );
  }
});

test("each part's handout text parses", async () => {
  const shown = numbered(shownSlides(await deckSlides())).map(handoutInput);
  handoutSlides(shown, null);
  for (let part = 1; part <= partCount(shown); part++) {
    handoutSlides(shown, part);
  }
});
