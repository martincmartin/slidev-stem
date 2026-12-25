// The root's .prettierrc: which parser it gives each file, and how it wraps.
// The plugin that it loads, slidev-prettier, has its own tests in its own repo
// (docs/talks.md, "Add a deck file").

import assert from "node:assert/strict";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { format, getFileInfo, resolveConfig } from "prettier";
import type { Options } from "prettier";

const LONG =
  "This sentence is long enough that a wrap at eighty columns must break it, and then once more.";

/** The options that Prettier uses for `file`, a path from this directory. */
async function optionsFor(file: string): Promise<Options> {
  const filepath = fileURLToPath(new URL(file, import.meta.url));
  const config = await resolveConfig(filepath);
  assert.ok(config);
  return { ...config, filepath };
}

/** A deck of one slide, after its frontmatter, with `body`. */
function deck(body: string): string {
  return `---\ntitle: Example\n---\n\n# A slide\n\n${body}\n`;
}

for (const [file, parser] of [
  ["../docs/example.md", "markdown"],
  ["../watches/docs/example.md", "markdown"],
  ["../watches/slides.md", "slidev"],
  ["../watches/pages/example.md", "slidev"],
] as const) {
  test(`Prettier parses ${file} as ${parser}, and refuses \`*\` in its math`, async () => {
    const options = await optionsFor(file);
    const info = await getFileInfo(options.filepath ?? "", {
      plugins: options.plugins ?? [],
    });
    assert.equal(options.parser ?? info.inferredParser, parser);
    await assert.rejects(
      format(deck("In $a^*$ and $b^*$."), options),
      /Write \\ast instead/,
    );
  });
}

test("a doc is wrapped; a deck's slide keeps its lines, and its article text is wrapped", async () => {
  const wrapped = /^This sentence .{1,66}\nthen once more\.$/m;
  assert.match(
    await format(`${LONG}\n`, await optionsFor("../docs/example.md")),
    wrapped,
  );
  const markup = `<Callout :left="680" :top="136"><span class="word">${LONG}</span></Callout>`;
  const out = await format(
    deck(`${markup}\n\n<!-- article\n${LONG}\n-->`),
    await optionsFor("../watches/slides.md"),
  );
  assert.ok(out.includes(markup), out);
  assert.match(out, wrapped);
});
