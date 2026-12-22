# Evidence

- `inputs/slide-click-2.png`: the slide at click 2 (2 p.m. in Greenwich) before
  the change, from the dev server, 1960 × 1104 px.
- `mockups.ts`: draws each option as an SVG over that screenshot, with the old
  clock painted out, in Ledger's values, and writes `mockups/<option>-zoom.png`
  (the slide's top-left 250 × 250 px) and `mockups/<option>-slide.png`, at 2×.
  Run it from the talk's directory:
  `node tasks/2026-12-21-greenwich-clock/evidence/mockups.ts`.
- `measure.py`: each option's gap to the globe and its detail (`PLAN.md`,
  "Method"). Run it from the talk's directory, after `mockups.ts`:
  `uv run python tasks/2026-12-21-greenwich-clock/evidence/measure.py`.
- `options.html`: the page that compares the options, as the user saw it. Open
  it from disk.
- `mockups/`: the option ids are `now` (the clock before), `b3` (chosen: the
  pocket watch with a light dial), `e`, `a`, `b2`, `d`, `b` and `c`, in the
  order of `PLAN.md`.
- `built/`: the slide as built, on 2026-12-21: at clicks 0 to 3 (from `dist/`),
  and its figure in the article (`figure.png`, from a dev server). Clicks 0 and
  2 have the hands' edges and the marks that end at the track; clicks 1 and 3
  and the figure are from before those two changes. `marks-before-after.png`:
  the five-minute marks at 3 and at 1, magnified 8 times, before (top) and after
  (bottom).
