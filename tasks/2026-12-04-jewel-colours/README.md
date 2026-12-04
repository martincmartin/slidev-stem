# The jewels' two colours

The watch drew its jewels in solid navy, with no outline, so they looked flat,
and the fork's prong seemed to dig into the impulse jewel. This task gives the
house palettes two material roles, `jewel` (the line) and `jewel-wash` (the
fill), and draws the jewels in them: a dark crimson line on a dusty rose fill
in Ledger.

- `instructions.md`: the request and the user's decisions.
- `PLAN.md`: the problem, the options mocked, the choice, the roles, the gates
  and the values.
- `tools/`:
  - `jewel_roles.py` derives the two roles for each house palette and measures
    them. Run it at the root of `stem/` with the house's tools at commit
    `21598c51`, the last one before this change:
    `PYTHONPATH=tools uv run python tasks/2026-12-04-jewel-colours/tools/jewel_roles.py`.
  - `apply_mock.py` put the temporary switch for the mock-ups into
    `watches/watch/palette.ts` and `watches/watch/generate.ts` (the URL
    `?jewel=ruby&line=rrggbb&wash=rrggbb`). It matches those files at
    `21598c51` only.
  - `grid.py` made a grid of the mock-ups' screenshots.
- `evidence/`: `jewel_roles.txt` (the tool's output) and the mock-ups' grids,
  each named for its round (`PLAN.md`, "The options").
