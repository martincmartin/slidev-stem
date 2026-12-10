import assert from "node:assert/strict";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { format, resolveConfig } from "prettier";
import type { Options } from "prettier";
import slidevPlugin from "prettier-plugin-slidev";
import * as prettierSlidev from "./prettier-slidev.ts";
import { slidevParserFor } from "./slidev-parser.ts";

const OPTIONS = {
  parser: "slidev",
  plugins: [slidevPlugin, prettierSlidev],
  // a deck at the root, which the root's Slidev parser reads
  filepath: fileURLToPath(new URL("example-deck.md", import.meta.url)),
};
const LONG =
  "This sentence is long enough that a wrap at eighty columns must break it, and then once more.";

/** A deck of one slide, after its frontmatter, with `body`. */
function deck(body: string): string {
  return `---\ntitle: Example\n---\n\n# A slide\n\n${body}\n`;
}

/** Format a deck of one slide whose article text is `articleText`. */
async function formattedArticle(
  articleText: string,
  options: Options = OPTIONS,
): Promise<string> {
  return await format(deck(`<!-- article\n${articleText}\n-->`), options);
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

test("an article comment is wrapped, with its word on the first line, and keeps its markers", async () => {
  const once = await format(
    deck(
      `<!-- article\n${LONG}\n\n[click]\n\n[figure: ${LONG}]\n-->\n\n<!--\nNotes.\n-->`,
    ),
    OPTIONS,
  );
  assert.ok(fits(once), once);
  assert.match(once, /<!-- article\n\nThis sentence/);
  assert.match(once, /\n\n\[click\]\n\n\[figure: This sentence/);
  assert.match(once, /then once more\.\]\n\n-->/);
  assert.equal(await format(once, OPTIONS), once);
});

test("an article comment that ends its slide stays an article comment", async () => {
  const once = await formattedArticle(LONG);
  assert.ok(fits(once), once);
  assert.match(once, /<!--\s*article\s*\n\nThis sentence/);
});

test("an article comment's first word, in any case, becomes lower case", async () => {
  const once = await format(
    deck(`<!-- Article\n${LONG}\n-->\n\n<!--\nNotes.\n-->`),
    OPTIONS,
  );
  assert.ok(fits(once), once);
  assert.match(once, /<!-- article\n\nThis sentence/);
  const note = await format(deck(`<!-- ARTICLE\n${LONG}\n-->`), OPTIONS);
  assert.ok(fits(note), note);
  assert.match(note, /<!--\s*article\s*\n\nThis sentence/);
});

test("a handout comment is wrapped as Markdown, with its word on the first line, and keeps its markers", async () => {
  const once = await format(
    deck(
      `<!-- Handout\n- ${LONG}\n- Short.\n\n[click]\n\n- ${LONG}\n-->\n\n<!--\nNotes.\n-->`,
    ),
    OPTIONS,
  );
  assert.ok(fits(once), once);
  assert.match(once, /<!-- handout\n\n- This sentence/);
  assert.match(
    once,
    /\n {2}then once more\.\n- Short\.\n\n\[click\]\n\n- This/,
  );
  assert.equal(await format(once, OPTIONS), once);
  const note = await format(deck(`<!-- handout\n- ${LONG}\n-->`), OPTIONS);
  assert.ok(fits(note), note);
  assert.match(note, /<!--\s*handout\s*\n\n- This sentence/);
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
    deck(`<!-- article\n${LONG}\n\n${aside}\n\n${pull}\n-->`),
    OPTIONS,
  );
  assert.ok(fits(once.replace(pull, "")), once);
  assert.match(once, /\n> \[!aside\] A title\n>\n> This sentence/);
  assert.ok(once.includes(pull), once);
  assert.equal(await format(once, OPTIONS), once);
});

/** The start of a paragraph: 78 columns at a print width of 80, so that the
 *  word after it does not fit on its line. */
const LEAD = `${"a ".repeat(38)}bb`;
/** Words too long to fit on a line after the word before them. */
const FAR = `${"y".repeat(79)} far.`;

/** A paragraph whose wrap puts `word` at the start of the second line,
 *  where it does not fit after `LEAD` and `after` does not fit after it:
 *  a spaced dash, then alone on its line, is syntax. */
function paragraphWith(word: string, after = FAR): string {
  return `${LEAD} ${word} ${after}`;
}

test("a word that is Markdown syntax at a line's start stays with the word before it", async () => {
  const cases = [
    paragraphWith("--"),
    paragraphWith("---", "often far."),
    `> ${paragraphWith("--")}`,
    `${LEAD}\n--\n\n${paragraphWith("--")}`,
    `${LEAD}b = ${FAR}`,
    paragraphWith("~~~", "yyyyyyyyyy far."),
    paragraphWith("```", "yyyyyyyyyy far."),
    paragraphWith("<div>", "yyyyyyyyyy far."),
    `${LEAD.slice(0, -1)} \\ ${FAR}`,
  ];
  for (const text of cases) {
    const once = await prettierSlidev.wrapped(text, 80);
    assert.equal(await prettierSlidev.wrapped(once, 80), once, text);
  }
});

test("a wrap that still changes what a reader sees fails, and names the paragraph", async () => {
  // the dash is on a line of its own in the text, so nothing holds it
  await assert.rejects(
    prettierSlidev.wrapped(`${LEAD}\n-- ${FAR}`, 80),
    /changes what a reader sees in the paragraph that starts:\na a a/,
  );
});

test("--- and ``` lines in a note or an article comment stay in their slide", async () => {
  for (const articleText of [
    "Text.\n\n***\n\nMore.",
    "Foo Bar   \n  ----\nBaz",
    "Text.\n\n  ````md\n  ```\n  ````",
    "Text.\n\n  ```sql\n  SELECT 1\n  --- a comment\n  ```",
    "Text.\n--- written by hand",
  ]) {
    const once = await formattedArticle(articleText);
    assert.equal(await format(once, OPTIONS), once, articleText);
    const deckRead = (await slidevParserFor(OPTIONS.filepath)).parseSync(
      once,
      OPTIONS.filepath,
    ) as { slides: unknown[] };
    assert.equal(deckRead.slides.length, 1, once);
  }
});

test("a code example in a note keeps its code, and a change to its code fails", async () => {
  const once = await formattedArticle("Text.\n\n```js\nlet x=1\n```");
  assert.match(once, /\nlet x=1\n/);
  await assert.rejects(
    formattedArticle("Text.\n\n```\nx  \ny\n```"),
    /changes what a reader sees/,
  );
});

test("--- inside an aside stays in its quote, and is no slide break", async () => {
  const once = await formattedArticle(
    "Text.\n\n> [!aside] A title\n>\n> One.\n>\n> ***\n>\n> Two.",
  );
  assert.match(once, /\n> One\.\n>\n> ---\n>\n> Two\./);
  assert.equal(await format(once, OPTIONS), once);
});

test("a spaced -- anywhere else is left to Prettier, and a second wrap changes nothing", async () => {
  for (let words = 30; words <= 42; words++) {
    const text = `${"a ".repeat(words)}bb -- often far.`;
    const once = await prettierSlidev.wrapped(text, 80);
    assert.equal(await prettierSlidev.wrapped(once, 80), once);
  }
});

test("Markdown with dashes wraps as Prettier wraps it: a table, a list, a quote, a break, a heading and code", async () => {
  const samples = [
    "| Year | Event |\n| --- | --- |\n| 1714 | Act |",
    "- first\n- -- second\n- third",
    "> A clock is a clock.\n> -- John Harrison",
    "line one  \n-- line two",
    "# Title\n-- by me",
    "```sql\nSELECT 1\n-- a comment\nx  -- y\n```\n-- after",
    "Run `a  -- b` with\n--quick, in 1850s--1870s.",
    "   ```sql\n   SELECT 1\n   --\n   ```",
  ];
  for (const sample of samples) {
    const prettier = await format(sample, {
      parser: "markdown",
      proseWrap: "always",
      printWidth: 80,
    });
    assert.equal(
      await prettierSlidev.wrapped(sample, 80),
      prettier.trimEnd(),
      sample,
    );
  }
});

test("commentProseWrap: preserve keeps the lines of the notes and the comments for readers", async () => {
  const body = `<!-- article\n${LONG}\n-->\n\n<!-- handout\n- ${LONG}\n-->\n\n<!--\n${LONG}\n-->`;
  const kept = await format(deck(body), {
    ...OPTIONS,
    commentProseWrap: "preserve",
  });
  assert.ok(kept.includes(`<!-- article\n${LONG}\n-->`), kept);
  assert.ok(kept.includes(`<!-- handout\n- ${LONG}\n-->`), kept);
  assert.ok(kept.includes(`<!--\n${LONG}\n-->`), kept);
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
  // its article text is wrapped all the same (commentProseWrap)
  const articleText = await formattedArticle(LONG, {
    ...slidesConfig,
    filepath: slides,
  });
  assert.ok(fits(articleText), articleText);
});
