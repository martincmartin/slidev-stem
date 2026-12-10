# Wrap the speaker notes and the narration

The options and the decision are in [`PLAN.md`](PLAN.md).

- 2026-12-06: the plugin has an option, `notesAndNarrationWrap`, that
  `.prettierrc` sets beside the deck's `proseWrap`, so that the config shows
  the wrap. A format fails if the wrap changes what a reader sees
  (`docs/talks.md`, "Add a deck file"). The wrap keeps a word that is Markdown
  syntax on the line of the word next to it, and the plugin reads each deck
  with its talk's Slidev parser
  ([`tasks/2026-12-06-format-deck-parser/`](../2026-12-06-format-deck-parser/PLAN.md)).
- 2026-12-10: the plugin wraps a slide's handout text (`<!-- handout … -->`) as
  it wraps the article text, and its option is now `commentProseWrap`, as it
  covers more than the notes and the article text
  ([`watches/tasks/2026-12-10-handout/`](../../watches/tasks/2026-12-10-handout/PLAN.md)).
