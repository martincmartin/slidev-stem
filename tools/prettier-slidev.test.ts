import assert from "node:assert/strict";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { format, resolveConfig } from "prettier";
import slidevPlugin from "prettier-plugin-slidev";
import * as prettierSlidev from "./prettier-slidev.ts";

const OPTIONS = {
  parser: "slidev",
  plugins: [slidevPlugin, prettierSlidev],
};
const LONG =
  "This sentence is long enough that a wrap at eighty columns must break it, and then once more.";

/** A deck of one slide, after its frontmatter, with `body`. */
function deck(body: string): string {
  return `---\ntitle: Example\n---\n\n# A slide\n\n${body}\n`;
}

/** Each line of `text` fits in 80 columns. */
function fits(text: string): boolean {
  return text.split("\n").every((line) => line.length <= 80);
}

test("a slide's speaker notes are wrapped at the print width, and a second format changes nothing", async () => {
  const once = await format(
    deck(`<!--\n[click]  ${LONG}\n[click] Short.\n-->`),
    OPTIONS,
  );
  assert.ok(fits(once), once);
  assert.match(once, /\[click\] This sentence/);
  assert.equal(await format(once, OPTIONS), once);
});

test("a narration is wrapped, with its word on the first line, and keeps its markers", async () => {
  const once = await format(
    deck(
      `<!-- narration\n${LONG}\n\n[click]\n\n[figure: ${LONG}]\n-->\n\n<!--\nNotes.\n-->`,
    ),
    OPTIONS,
  );
  assert.ok(fits(once), once);
  assert.match(once, /<!-- narration\n\nThis sentence/);
  assert.match(once, /\n\n\[click\]\n\n\[figure: This sentence/);
  assert.match(once, /then once more\.\]\n\n-->/);
  assert.equal(await format(once, OPTIONS), once);
});

test("a narration that ends its slide stays a narration", async () => {
  const once = await format(deck(`<!-- narration\n${LONG}\n-->`), OPTIONS);
  assert.ok(fits(once), once);
  assert.match(once, /<!--\s*narration\s*\n\nThis sentence/);
});

test("a narration's first word, in any case, becomes lower case", async () => {
  const once = await format(
    deck(`<!-- Narration\n${LONG}\n-->\n\n<!--\nNotes.\n-->`),
    OPTIONS,
  );
  assert.ok(fits(once), once);
  assert.match(once, /<!-- narration\n\nThis sentence/);
  const note = await format(deck(`<!-- NARRATION\n${LONG}\n-->`), OPTIONS);
  assert.ok(fits(note), note);
  assert.match(note, /<!--\s*narration\s*\n\nThis sentence/);
});

test("another comment is left as it is", async () => {
  const kept = `<!-- A note for the editor:\n${LONG}\n  - a list\n  - as it was\n-->`;
  const once = await format(
    deck(`${kept}\n\nText.\n\n<!--\nNotes.\n-->`),
    OPTIONS,
  );
  assert.ok(once.includes(kept), once);
});

test("a marked quote keeps its marker line; a pull quote keeps every line", async () => {
  const aside = `> [!aside] A title\n>\n> ${LONG}`;
  const pull =
    "> [!quote script-1714]\n> by reason of the motion of a Ship,\n> the variation of heat & cold,";
  const once = await format(
    deck(`<!-- narration\n${LONG}\n\n${aside}\n\n${pull}\n-->`),
    OPTIONS,
  );
  assert.ok(fits(once.replace(pull, "")), once);
  assert.match(once, /\n> \[!aside\] A title\n>\n> This sentence/);
  assert.ok(once.includes(pull), once);
  assert.equal(await format(once, OPTIONS), once);
});

test("`*` in math is still refused, before any wrap", async () => {
  await assert.rejects(
    format(deck("<!--\nIn $a^*$ and $b^*$.\n-->"), OPTIONS),
    /Write \\ast instead/,
  );
});

test("with the root's config, a doc is wrapped, and a deck's slide keeps its lines", async () => {
  const doc = fileURLToPath(new URL("../docs/example.md", import.meta.url));
  const slides = fileURLToPath(
    new URL("../watches/slides.md", import.meta.url),
  );
  const docConfig = await resolveConfig(doc);
  const slidesConfig = await resolveConfig(slides);
  assert.ok(docConfig && slidesConfig);
  const wrappedDoc = await format(`${LONG}\n`, {
    ...docConfig,
    filepath: doc,
  });
  assert.ok(fits(wrappedDoc), wrappedDoc);
  const markup = `<Callout :left="680" :top="136"><span class="word">${LONG}</span></Callout>`;
  const deckOut = await format(deck(markup), {
    ...slidesConfig,
    filepath: slides,
  });
  assert.ok(deckOut.includes(markup), deckOut);
});
