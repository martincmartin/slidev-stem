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

`evidence/` holds contact sheets of the prints. They show the talk's pictures,
each under its own licence (the README of its directory in `public/`).
