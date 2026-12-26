// The talks' shared spelling rules, cspell.json: which text of a deck file does
// cspell check, and which British spellings and typos does it report?

import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const CSPELL = fileURLToPath(
  new URL("../node_modules/.bin/cspell", import.meta.url),
);
const CONFIG = fileURLToPath(new URL("cspell.json", import.meta.url));

/** The words that cspell reports in `source`, a deck file, in order. */
function reported(source: string): string[] {
  const result = spawnSync(
    CSPELL,
    [
      ...["--config", CONFIG, "--words-only"],
      ...["--no-progress", "--no-summary", "stdin://slides.md"],
    ],
    { input: source, encoding: "utf8" },
  );
  if (result.error) throw result.error;
  // 1: it reports a word. Another status, or no word with it, is an error.
  const words = result.stdout.split("\n").filter(Boolean);
  assert.equal(result.status, words.length > 0 ? 1 : 0, result.stderr);
  return words;
}

// In these decks, a word that starts with "qq" shows, and a word that starts
// with "zz" does not.

test("the frontmatter's shown values are checked, and nothing else in it", () => {
  const deck = `---
title: qqtitle
# zzcomment
watch: [zzpiece]
camera:
  view: zznested
history: "c. 1675 qqhistory"
articleTitle: "qqarticle"
---

# qqheading

---
class: zzclass
eyebrow: qqeyebrow
---

qqbody: qqtext
`;
  assert.deepEqual(reported(deck), [
    "qqtitle",
    "qqhistory",
    "qqarticle",
    "qqheading",
    "qqeyebrow",
    "qqbody",
    "qqtext",
  ]);
});

test("the article text, the handout text and the speaker note are checked, and no other comment", () => {
  const deck = `---
title: Gears
---

<!-- zzcomment -->

qqbody

<!-- Article
[NoFigure]

qqarticle

[figure 2-3: qqalt]

> [!aside] qqaside

[endcaptions]
-->

<!-- handout
[click:2]

- qqhandout
-->

<!-- qqnote -->

---

<!-- zzsecond -->

qqlast

<!--
qqending
-->
`;
  assert.deepEqual(reported(deck), [
    "qqbody",
    "qqarticle",
    "qqalt",
    "qqaside",
    "qqhandout",
    "qqnote",
    "qqlast",
    "qqending",
  ]);
});

test("styles, scripts, code, tags and expressions are not checked", () => {
  const deck = `# qqheading

<script setup>
const zzscript = 1;
</script>

<div v-click :class="{ zzname: $clicks >= 4 }">qqshown</div>

\`zzcode\` and {{ zzexpression }}

\`\`\`ts
const zzblock = 1;
\`\`\`

qqafter

<style>
.zzstyle {
}
</style>
`;
  assert.deepEqual(reported(deck), ["qqheading", "qqshown", "qqafter"]);
});

test("British spellings and typos are reported, in any case and in a compound", () => {
  assert.deepEqual(
    reported("Centre, grey-green, JEWELLED, colour. Thats it: we cant.\n"),
    ["Centre", "grey", "JEWELLED", "colour", "Thats", "cant"],
  );
  assert.deepEqual(
    reported("The center, gray-green, jeweled. That's it: we can’t.\n"),
    [],
  );
});
