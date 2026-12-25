# Prettier wraps the narration and the speaker notes

**Status:** built (2026-11-28). 2026-11-28, later: the user chose to wrap all
other Markdown too (`proseWrap: "always"`); decks keep `"preserve"`, because
a wrap splits a slide's component markup (85 lines of `watches/slides.md`).
The current rules are in
[`docs/talks.md`](../../docs/talks.md), "Add a deck file", and
[`docs/export.md`](../../docs/export.md), "Rules that hold now". 2026-12-25: the code moved to
the shared plugin, `slidev-prettier`, with the same output.

## Request (2026-11-28)

The user writes the narration (`<!-- narration … -->`, the article's text) and
the speaker notes as flowing text, in HTML comments. Prettier left them as
they were, so lines that the user edited by hand ran long. Can Prettier wrap
them, as it would Markdown?

## Facts

- `prettier-plugin-slidev` (about 100 lines) formats each slide's content
  with Prettier's Markdown parser, which copies an HTML comment as it is. It
  prints the slide's notes (its last comment, when the comment ends the
  slide: `@slidev/parser`) as they were.
- The root's `.prettierrc` uses Prettier's defaults: `printWidth` 80 and
  `proseWrap: "preserve"`.
- Both comments are Markdown. A line break inside a paragraph is a space, so
  a wrap changes the file, not what renders.
- The narration's markers are found anywhere in the text (the regexes of
  `watches/addons/narration/narration.ts`), and Slidev finds a note's
  `[click]` anywhere (`@slidev/cli`). So a marker may move within its
  paragraph.
- Two kinds of line in the narration are syntax: the marker line of a quote
  block (`> [!aside] Title`, `> [!credit]`, `> [!quote classes]`), and each
  line of a pull quote (`> [!quote]`: a line of the quote for each line).
  A plain Markdown wrap joins both. The first version did, in the Newton
  quote and in each aside and credit; this check found it.

## Options

1. **The narration and the notes only** (chosen). Both are known to be
   Markdown, and both are what the user writes as flowing text.
2. **Every comment of a deck file.** The other comments are notes for whoever
   edits the deck; some hold lists, numbers or sketches that a wrap would
   join. They cost little to wrap by hand.
3. **No change; the Rewrap extension (⌥Q) by hand.** No code, but by hand and
   uneven.

Not chosen: `proseWrap: "always"` for all Markdown. It does not reach the
comments, and it would rewrap every doc of the repo.

## How

`tools/prettier-slidev.ts` wraps prettier-plugin-slidev's parser: it formats
each slide's notes and narration with Prettier's Markdown parser,
`proseWrap: "always"`, at the file's `printWidth`, and the plugin's printer
prints the result. A marked quote block keeps its marker line (and a blank
line after it, if it has one), and its text is wrapped 2 columns narrower;
a pull quote stays as it is. The math check (`refusingStarsInMath`) runs
first, on the text as written. It is a house item: `watches` was the only
talk in progress.

The deck override's globs (`slides.md`, `slides-*.md`, `**/pages/*.md`) give
a file that a deck imports the same parser, so it is wrapped too.
`talkcheck` already fails a deck file that misses the override.

## Evidence (2026-11-28)

`check_reflow.py` (a copy, here) on `watches/slides.md` before and after:

```text
equal but whitespace, quote prefixes, link brackets: True
marker lines the same: True 17
pull quotes the same: True 1
block starts the same: True
```

- Prettier puts angle brackets around a link's URL that holds parentheses
  (`(<https://…_(Gemälde)_01.jpg>)`): the same link in CommonMark. The deck
  had some written so already.
- A second format changes nothing.
- The tests are in `tools/prettier-slidev.test.ts`.
