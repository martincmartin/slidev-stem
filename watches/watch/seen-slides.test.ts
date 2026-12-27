// What the export reads of a slide (seen-slides.ts), on a stub of a handout's
// build, in Chromium.

import assert from "node:assert/strict";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { drawingOf, readSlides } from "./seen-slides.ts";
import type { SeenClick } from "./seen-slides.ts";

/** A deck of one slide with two clicks. Click 1 fades a word out, and shows
 *  a photo and a chart. */
const DECK = `<!doctype html>
<style>
  .fades { transition: opacity 0.1s; }
  .off { opacity: 0; }
</style>
<div class="layer"><p>Of a layer</p></div>
<div data-slidev-no="1"><div class="slidev-layout" style="font: 20px/1 Arial">
  <h1>Wheels &amp; <em>gears</em>, turning</h1>
  <p>One<br>two</p>
  <p id="word" class="fades">Fades</p>
  <p class="off">Never shown</p>
  <p data-scale>$5k</p>
  <img id="photo" class="off" alt="A photo." src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" width="9" height="9">
  <img alt="" src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" width="9" height="9">
  <svg id="chart" class="off" width="9" height="9"><path d="M0,0h9"/></svg>
  <svg class="callout-art" width="9" height="9"><path d="M0,0h9"/></svg>
</div></div>
<script>
  window.__handout__ = {
    lastClick: () => 1,
    go: async (slide, click) => {
      word.classList.toggle("off", click === 1);
      photo.classList.toggle("off", click === 0);
      chart.classList.toggle("off", click === 0);
    },
  };
</script>`;

/** What the slide of the deck with the page `html` shows. */
async function seenOn(html: string): Promise<readonly SeenClick[]> {
  const deck = await mkdtemp(join(tmpdir(), "seen-slides-"));
  try {
    await writeFile(join(deck, "index.html"), html);
    return (await readSlides(deck, [1])).get(1) ?? [];
  } finally {
    await rm(deck, { recursive: true, force: true });
  }
}

test("each click has its words, its pictures and its drawing", async () => {
  const [first, second, ...more] = await seenOn(DECK);
  assert.deepEqual(first, {
    // the slide's own first; a space for a line break, and none that the
    // page does not have
    words: ["Wheels & gears, turning", "One two", "Fades", "Of a layer"],
    pictures: [],
    drawing: null,
  });
  assert.deepEqual(second?.words, [
    "Wheels & gears, turning",
    "One two",
    "Of a layer",
  ]);
  assert.deepEqual(second.pictures, ["A photo."]);
  assert.notEqual(second.drawing, null);
  assert.equal(more.length, 0);
});

test("a deck that breaks, or asks another host for something, is an error", async () => {
  await assert.rejects(
    seenOn(`${DECK}<img src="https://example.org/photo.png">`),
    /outside request: https:\/\/example\.org\/photo\.png/,
  );
  await assert.rejects(
    seenOn(`${DECK}<script>throw new Error("broken")</script>`),
    /page error: broken/,
  );
});

test("a drawing is the same if only the way to it differs", () => {
  const watch = (state: Record<string, unknown>) =>
    drawingOf({ watch: JSON.stringify(state), svg: null });
  assert.equal(
    watch({ show: ["wheel"], move: "fly", flash: ["wheel"] }),
    watch({ show: ["wheel"], move: "straight" }),
  );
  assert.notEqual(watch({ show: ["wheel"] }), watch({ show: ["fork"] }));
  assert.notEqual(
    drawingOf({ watch: null, svg: "one" }),
    drawingOf({ watch: null, svg: "two" }),
  );
  assert.equal(drawingOf({ watch: null, svg: null }), null);
});
