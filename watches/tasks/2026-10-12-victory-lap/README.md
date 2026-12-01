# The victory lap

A slide whose only text is the time scale: a tour of the train, from the
motion works to the balance, with a camera that tilts, turns and zooms. The options, the
evidence and the steps are in [PLAN.md](PLAN.md).

- `tools/touches.py`: where each touch is, the speed of each stop, and what
  a low view of the barrel's touch can see. Output: `out/touches.txt`.
- `tools/heights.ts`: each piece's heights in the model. Output:
  `out/heights.txt`.
- `tools/design-before.json`: the design at the start of the task.

## Later decisions

- 2026-10-12: the tour's last stop, the cover's picture, is now a slide of
  its own: the Changed The World section (`layout: section`, PART 2). The
  Recap slide ends at the balance (click 8). The camera's move is the same.
- 2026-12-01: the slide's title is now "The Whole Watch", not "Recap". The
  title does not show on the slide; the article uses it as the section's
  heading. The code's names follow it (`watch/whole-watch.ts`, the views
  `whole watch barrel` and the rest, the class `whole-watch`).
