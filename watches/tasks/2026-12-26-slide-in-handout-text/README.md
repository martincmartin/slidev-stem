# The slide's words and changes in the handout's text export

How `pnpm handout:text` can give a chatbot what the slide shows and what each
click changes.

- 2026-12-26: the user approved the plan, and steps 1 to 4 and 6 are built.
  Differences from the plan: the numbers of a scale have `data-scale`, not
  `aria-hidden`, because the maps' labels are in `aria-hidden` drawings; and
  `pnpm handout:text --missing` lists 30 pages with no description, not 31.
  Step 5, the descriptions, is also done: the user approved the drafts, and 36
  are in `slides.md`. `--missing` lists no page, and the PDF is the same as
  before, in text and in pixels.
  The handout's prose is 2,100 words, not the plan's 2,102.
- 2026-12-27: the export says when big words cover the whole slide (the Hunt for
  Juan Fernández Island and The Swiss Win the War slides). `--missing` did not
  find these clicks: it looks for changes in the watch, the globe and SVG, and
  the big words are HTML. The bars of the Thirty Years, Four Tries timeline are
  HTML too.
- 2026-12-28: a `[visual: …]` marker goes at the click where the drawing changes,
  not at the last click of its page, so that `--live` describes the drawing on
  time. Three markers moved one click earlier (Longitude From Time, World War I,
  and The Swiss Win the War). The PDF's text is the same.

- [PLAN.md](PLAN.md): the options, the data, the recommendation and the steps.
- [descriptions.md](descriptions.md): step 5's drafts: the 30 missing
  descriptions and 6 replacements.
- `tools/words.ts`: the prototype. It walks a built deck and gives the words and
  the pictures' alt text at each click:
  `node words.ts <dist> <out.json>`, from `tools/`.
- `tools/pages.ts`: counts the handout's pages, the pages on which the watch or
  a map changes, and those that the article already describes.
- `evidence/`: what the two gave on 2026-12-26.
