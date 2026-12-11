# A part of the article on paper

Started 2026-12-11. The request, the causes, the options and the result:
`PLAN.md`.

`tools/` holds the scripts that gave the evidence, as they ran. They import
Playwright by absolute paths in the worktree where they ran
(`/Users/martin/Develop/slidev/stem/work2`), and take the address of a dev
server's article page:

- `bidi-print.mjs`: prints a page to PDF in the real Firefox
  (`/Applications/Firefox.app`), headless, through WebDriver BiDi
  (`browsingContext.print`). `SHRINK=0` prints at 100% scale.
- `sheet.sh`: `bidi-print.mjs` at 100% scale, then each page as a PNG
  (poppler's `pdftoppm`) and a contact sheet (ImageMagick).
- `chromium-print.mjs`: prints a page to PDF in Playwright's Chromium, Letter,
  with backgrounds.
- `webkit-print-media.mjs`: Playwright's WebKit, with print media at Letter
  width, after a `beforeprint` event: the figures' sizes, and a screenshot.
- `screen-check.mjs`: each figure's width and scale on the screen, in the three
  engines.
- `shot.mjs`: screenshots of three figures of Part 1, to compare two servers.
- `bidi-print-heights.mjs`: `bidi-print.mjs` that prints one load at each paper
  height in `HEIGHTS` (cm, comma-separated).
- `tail.mjs`: in Firefox with print media, the room below the page's last line,
  and each element that reaches into it.

`evidence/` holds contact sheets of the prints. They show the talk's pictures,
each under its own licence (the README of its directory in `public/`).

## Runs

- 2026-12-11: made live on Part 1, at the user's request. The deck frozen at
  5c1164b3 (`2026-12-11-5c1164b3f3`, 285 files, each checked by SHA-256 on the
  server) and named in `FROZEN_DECKS`; post 800 backed up outside the repo and
  updated. Its content changed from the live one by the print style, the deck's
  address and one sentence that `slides.md` had revised ("about nine seconds a
  day" to "nine seconds a day"); its title, excerpt, SEO fields, status, date
  and featured image did not. The 29 live stills were downloaded, checked
  against their hashes and used again: nothing was uploaded. The live post
  prints on 22 pages in Firefox and 16 in Chromium, as the dev page did, and on
  the screen it has 29 of 29 figures live, no still shown and no page error, in
  Chromium, Firefox and WebKit.
- 2026-12-11: the user's print of Part 2 in Firefox, to an HP printer, had an
  empty 15th page. Cause: the theme's padding below the post's last line
  (`padding-bottom: var(--wp--preset--spacing--60)`, 50 px, in a style
  attribute), and the body's 1 px border. When the last line ended within
  50 px of a page's end, the padding took a page of its own. Printed at 50 paper
  heights, 25.0 to 29.9 cm (`tools/bidi-print-heights.mjs`): 11 had an empty
  last page before (26.8 to 27.7 cm and 28.3 cm), none after the print style
  set that padding and the border to 0.
- 2026-12-11: post 800 updated with that fix, at the user's request (backup
  outside the repo). Its content changed by that rule only; its title, excerpt,
  SEO fields, status, date and featured image did not, and nothing was
  uploaded. The live post in Firefox at 20 paper heights, 25.0 to 29.75 cm: no
  empty last page.
