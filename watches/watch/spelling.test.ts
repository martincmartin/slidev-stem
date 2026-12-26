// The talk's spelling check, ../cspell.json: which frontmatter values does it
// read, and does it know the article text's markers? The rest is tested in the
// package that it imports, slidev-cspell.

import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const TALK = fileURLToPath(new URL("..", import.meta.url));

test("the check reads the shown frontmatter values and the article text, not the rest", () => {
  // A word that starts with "qq" shows, and a word that starts with "zz" does not.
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

<!-- article
[nofigure]

[figure 2-3: qqalt]

> [!aside] qqaside

[endcaptions]
-->

---
class: zzclass
eyebrow: qqeyebrow
---

qqbody: qqtext and \`zzcode\`, not the qqcentre centre
`;
  const result = spawnSync(
    fileURLToPath(new URL("../node_modules/.bin/cspell", import.meta.url)),
    ["--words-only", "--no-progress", "--no-summary", "stdin://slides.md"],
    { cwd: TALK, input: deck, encoding: "utf8" },
  );
  assert.equal(result.status, 1, result.stderr);
  assert.deepEqual(result.stdout.trim().split("\n"), [
    "qqtitle",
    "qqhistory",
    "qqarticle",
    "qqheading",
    "qqalt",
    "qqaside",
    "qqeyebrow",
    "qqbody",
    "qqtext",
    "qqcentre",
    "centre",
  ]);
});
