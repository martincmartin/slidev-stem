# The slide's words and changes in the handout's text export

How `pnpm handout:text` can give a chatbot what the slide shows and what each
click changes.

- 2026-12-26: the user approved the plan, and steps 1 to 4 and 6 are built.
  Differences from the plan: the numbers of a scale have `data-scale`, not
  `aria-hidden`, because the maps' labels are in `aria-hidden` drawings; and
  `pnpm handout:text --missing` lists 30 pages with no description, not 31.
  Step 5, the descriptions, is open.
  The handout's prose is 2,100 words, not the plan's 2,102.

- [PLAN.md](PLAN.md): the options, the data, the recommendation and the steps.
- `tools/words.ts`: the prototype. It walks a built deck and gives the words and
  the pictures' alt text at each click:
  `node words.ts <dist> <out.json>`, from `tools/`.
- `tools/pages.ts`: counts the handout's pages, the pages on which the watch or
  a map changes, and those that the article already describes.
- `evidence/`: what the two gave on 2026-12-26.
