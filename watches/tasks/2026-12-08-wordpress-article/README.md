# Part 2 of the article as a WordPress.com post

Started 2026-12-08. The request: `instructions.md`. The options, the choice
and what WordPress.com allows: `PLAN.md`.

## Files

- `tools/wordpress-draft.ts`: writes a part as a draft post on
  martincmartin.com, through the REST API. How to run it: its header. It
  imports the talk's code (`markdownPage`, `MARKDOWN`, `pictureKey`), so it
  runs only with the talk as it was when it ran: a later run must check that
  those still exist.
- `tools/still-check.ts`: what an iframe of a figure shows before the
  deck's code runs, with its scripts blocked.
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
- 2026-12-08: the figure-only view published (commit `948caf26`).
  `embed-check.ts` with `DECK` set to GitHub Pages passes in Chromium and
  WebKit. Draft 743 updated with the default `--figures` (GitHub Pages), and
  pull quotes as the article's (`ArticleQuote.vue`): a line for each line,
  the type shrunk to fit, the italics in the palette's accent. Italianno
  installed in the site's Font Library through the API, at the user's
  request: the Fontsource file that the deck uses.
- 2026-12-08: before the deck's code ran, each iframe showed the top of the
  part's static page, its title. The static page now shows only the
  figure's still with `?figure=` (`FIGURE_ALONE` in `static-page.ts`).
  `still-check.ts` loads three figures with the deck's scripts blocked: each
  shows its still alone (`evidence/still-check/`).
- 2026-12-08: decision changed. Draft 743 now uses the embed build, one copy
  of the deck for all of the post's figures, in place of an iframe for each
  (`tasks/2026-12-08-wordpress-part-1/`: Part 1 has 29 live figures, past
  the browser's limit of WebGL contexts). No post uses the figure-only view
  now.
- 2026-12-08: at the user's request, the figure-only view (`?figure=<id>`,
  its height message and `FIGURE_ALONE`) removed from the talk: nothing used
  it. This task's tools need it, so they no longer work on `main`; its
  evidence stays.
