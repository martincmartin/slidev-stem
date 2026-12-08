# Part 2 of the article as a WordPress.com post

Started 2026-12-08. The request: `instructions.md`. The options, the choice
and what WordPress.com allows: `PLAN.md`.

## Files

- `tools/wordpress-draft.ts`: writes a part as a draft post on
  martincmartin.com, through the REST API. How to run it: its header. It
  imports the talk's code (`markdownPage`, `MARKDOWN`, `pictureKey`), so it
  runs only with the talk as it was when it ran: a later run must check that
  those still exist.
- `tools/embed-check.ts`: the figure-only view in an iframe, on another
  origin, in each engine: the height messages and a screenshot of each.
- `evidence/`: what the runs printed, and the screenshots.

## Runs

- 2026-12-08: `embed-check.ts` in Chromium, Firefox and WebKit: each figure
  sends its height from the deck's origin, with no page error
  (`evidence/embed-check/`). Firefox's headless screen is shorter, so its
  watch is smaller (599 px against 735 px): the limit is a part of the
  screen's height.
- 2026-12-08: `--create`, with the iframes at the local preview server:
  draft 743, 5 live figures and 8 images (`evidence/create-draft.txt`).
  WordPress kept the 5 iframes and the script.
- 2026-12-08: draft 743 updated: wide figures and pull quotes (up to 980
  px), asides in the right margin from 1280 px, images at most 80% of the
  window's height, and the palette's paper as the post's background. The
  post needs a theme with wide blocks (a block theme's "wide width"): the
  user switched the site's theme from Twenty Ten to Twenty Twenty-Five.
