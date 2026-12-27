# The slide's words and changes in the handout's text export

How `pnpm handout:text` can give a chatbot what the slide shows and what each
click changes. A plan: nothing in it is built yet.

- [PLAN.md](PLAN.md): the options, the data, the recommendation and the steps.
- `tools/words.ts`: the prototype. It walks a built deck and gives the words and
  the pictures' alt text at each click:
  `node words.ts <dist> <out.json>`, from `tools/`.
- `tools/pages.ts`: counts the handout's pages, the pages on which the watch or
  a map changes, and those that the article already describes.
- `evidence/`: what the two gave on 2026-12-26.
