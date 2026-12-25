# Read each deck with its talk's Slidev parser, and hold risky words in the wrap

The options, the evidence and the decision are in [`PLAN.md`](PLAN.md). The
rules are in `docs/talks.md`, "Add a deck file".

2026-12-25: the code moved from `tools/prettier-slidev.ts` to the shared
plugin, `slidev-prettier`, with the same output. The plugin also keeps an empty
speaker note, which `prettier-plugin-slidev` drops.
