# Plan

## The problem

`tools/prettier-slidev.ts` wraps a slide's speaker notes and narration
(`tasks/2026-11-28-wrap-comments/`). Reviews on 2026-12-06 found that the
wrap could change a deck, with no error:

- **A word that is Markdown syntax can land at the start or end of a line.** A
  spaced `--` or `=` alone under text makes a heading. `~~~` or ```` ``` ````
  opens code, `<div>` starts HTML, and a backslash at the end of a line is a
  line break. Prettier's own wrap keeps only `-`, `+`, `*`, `#`, `>`, `1.` and
  `1)` off the start of a line (its rule `/^>|^(?:[*+-]|#{1,6}|\d+[).])$/`).
- **`prettier-plugin-slidev` 1.0.5 parses with `@slidev/parser` 0.47.5.** That
  parser ends a slide at a line that starts with `---` even inside a comment.
  It also takes a line that starts with ```` ``` ```` there as the start of
  code, which can join the next slide. A wrap that makes such a line, or one
  that unindents a fence, loses text at the next format. So does a `---` line
  typed into a note by hand, with no wrap at all. 1.0.5 is the plugin's latest
  release (2024-02-29). The talk's Slidev uses `@slidev/parser` 53.2.1, which
  tracks HTML comments and has none of these faults.

## Options

1. **Guards only:** keep Prettier's wrap and the old parser. Refuse a format
   if Prettier's Markdown tree changes, or if the old parser would read the
   wrapped slide as more or fewer slides. This was the state before this task.
   - Pro: no new dependency.
   - Con: about 50 lines that copy the plugin printer's layout. It refuses
     safe text, such as a `---` line in unindented SQL code. It misses a `---`
     typed into a note, because that slide is already split before the wrap.
     It asks the author to reword prose for a tool's sake.
2. **The root's `@slidev/parser` 53 for every deck.**
   - Pro: one parser, one code path.
   - Con: the house then depends on a Slidev version that no talk chose. Each
     talk pins its own versions (`docs/talks.md`, "Why each talk is its own
     project").
3. **Each talk's own `@slidev/parser`, found from the deck's path, as
   `tools/spellcheck.ts` already did.** The root has `@slidev/parser` only for
   decks outside a talk, which the tools' tests are.
   - Pro: the formatter reads a deck exactly as its talk's Slidev does. The
     loader is shared with the spell check (`tools/slidev-parser.ts`).
   - Con: a root dev dependency.
4. **Hold the risky words:** before the wrap, write the space before a risky
   word (and after a backslash) as U+2005 FOUR-PER-EM SPACE, which Prettier
   does not split at (it splits at `[\t\n ]` only) and Markdown reads as white
   space. The wrap's result gets plain spaces back. Only spaces in paragraph
   text are held, as Prettier's Markdown parser places them: a space in a
   table's `| --- |` row, after a list or quote marker, or in code, stays.
   - Pro: the format no longer fails for ordinary prose.
   - Con: a line can run one word past the print width. The text must not
     hold U+2005 itself (the plugin refuses it).

## Decision

Options 3 and 4, chosen by the user on 2026-12-06. The tree comparison from
option 1 stays as a safety net. The split-or-join check goes.

## Evidence

- `@slidev/parser`'s types package, `@slidev/types` 53, brings Vite, Vue and
  more. The root's override `"@slidev/parser>@slidev/types": "-"`
  (`pnpm-workspace.yaml`) drops it: the root's `node_modules/.pnpm` stays at
  314 MB. The parser's runtime imports only `@antfu/utils` and `yaml`.
- On `watches/slides.md`, 0.47.5 and 53.2.1 give the same 32 slides, with the
  same `content`, `note`, `frontmatterRaw` and `frontmatterStyle`. Those are
  the fields the plugin's printer reads (review of 2026-12-06).
- All 35 deck files in the repo format to the same bytes after the change.
- A format of `watches/slides.md` takes about 0.29 s, as before the guards
  (0.27–0.28 s). The hold parses a paragraph's Markdown only when the text
  has a risky word.
- Of 16 tokens put where a wrap moves them to the start of a line, the
  article's renderer read 6 differently (`--`, `~~~`, `\`, `<div>`, `<pre>`,
  `<!--`). Prettier holds the other 10. The hold covers the 6, and
  `tools/prettier-slidev.test.ts` has the cases.
