# Spelling with cspell only

Decided on 2026-12-26: each talk checks its spelling with cspell and a config
file, as `bogleheads/main/survey2026` does. `tools/spellcheck.ts` and codespell
are gone. The rules now: `docs/talks.md`, "The spelling check".

## What was there

Since 2026-10-27, `tools/spellcheck.ts` made a copy of each deck file with only
the text that shows (it used the talk's Slidev parser), and ran two checkers on
the copy:

- cspell, for words that US English does not know;
- codespell, for British spellings and for common misspellings.

`inputs/` has the script, its parser helper and the talk's two word lists.

## Is codespell necessary?

How many words of each codespell list does cspell 10.7.0 (US English) accept?

| codespell 2.4.3 list | Words | cspell accepts |
| --- | --- | --- |
| British spellings | 535 | 104 |
| Rare: real words that are often typos | 320 | 227 |
| Common misspellings | 64,972 | about 380 plain words of 4 letters or more, and some short ones |

- On the words of all 253 versions of the deck files in git, codespell's two
  typo lists found only "Chanel", which is correct, and "re-used". Its British
  list found five words, and cspell accepts two of them: "centre" and
  "coloured". A typo that was corrected before its commit does not show here.
- codespell does not report "grey-green". It does not know "jewelled",
  "jeweller", "calibre", "anticlockwise", "lustre", "tyre" or "plough", and
  cspell accepts them too.

So `flagWords` in `tools/cspell.json` replaces it: the 104 words
(`evidence/british-that-cspell-accepts.txt`) without "dialogue" and "dialogues",
which are American too; more British words that cspell accepts; and 26 likely
typos. The loss: a few hundred unlikely typos, and codespell's later updates.

## Is the script necessary?

The script was there because cspell alone gave many false reports on the deck's
code and markup. Seven patterns in cspell's own `ignoreRegExpList` leave out the
same text. `evidence/compare-patterns.ts` compares them with the script on each
version of the deck files in git (`compare-patterns.out.txt`):

- 254 versions, 732,666 shown words. No word is checked only by the script.
- 148 distinct words are checked only by the patterns: the names of the shown
  frontmatter keys, the article text's markers, and a few comments of early
  versions. In the current deck, only two needed an entry in `words`:
  "nofigure" and "endcaptions".

## Options

1. **cspell and a config file (chosen).** The same command and files as in the
   user's other talks, no code of our own, no Python package, and VS Code's
   cspell extension can read the same config. The patterns are regular
   expressions, and a wrong one hides text with no error: `tools/cspell.test.ts`
   tests each one.
2. **Keep the script, without codespell.** The Slidev parser finds the slides
   exactly. But it is about 280 lines and a parser helper for the same result.
3. **Keep both checkers.** The most typos, for a second word list in each talk
   and a Python package.

The house list is in `tools/`, not in each talk, because American spelling is a
rule for all the talks. aspell and Harper were tried on 2026-10-27: aspell found
as much, but no lockfile pins it; Harper found as much, with about 100 false
reports.

Later on 2026-12-26: the word list and the patterns moved from `tools/cspell.json`
to the package `slidev-cspell`, in the repository slidev-tools, which the
Bogleheads talks use too. The frontmatter pattern moved to `watches/cspell.json`.
