# The handout on the web

The live page of the handout, with the whole talk and its private content, is on
martincmartin.com, at an address that only the people who need it have. This
task chose the place, the form of the addresses, and what a new copy keeps of
the old one. How it works: [`docs/handout.md`](../../docs/handout.md), "The
handout on the web".

The address is a secret, so it is not in this task: it is in `stem-private`.

- `instructions.md`: the requests, from 2026-12-28.
- `PLAN.md`: the options for the place and for the addresses, with the reasons;
  the site's cache, measured; the song lines; and the checks.
- `tools/live.ts`: the check of the page on the site, in one browser engine:
  `node tools/live.ts ENGINE ORIGIN PATH OUTDIR`. It imports the talk's
  `art/browser.ts`.
