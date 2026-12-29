# The handout

Started 2026-12-10. The request, the options and the decisions: `PLAN.md`.

`tools/` holds the prototypes that gave the evidence, as they ran. They import
the talk's code by absolute paths in the worktree where they ran
(`/Users/martin/Develop/slidev/stem/work2/watches`), and take a built deck's
directory as their argument:

- `iframe-pdf.ts`: an iframe of `/4?print=clicks&clicks=1` beside a column,
  printed by Chromium; and the try of the arrow keys on a printed page, which
  did not step.
- `walk-clicks.ts`: the walk of the live deck with the right arrow, which found
  every slide's clicks in 4.0 s.
- `iframe-fit.ts`: the slide's box in an iframe of each size.
- `join-links.ts`: a page's link after pdf-lib joins the pages.

## Runs

- 2026-12-10: the prototype printed the slide in its iframe: the text as fonts
  (Fraunces, IBM Plex Sans), the watch's still as one image. A built deck's
  printed page does not step with the arrow keys (31 presses, no change of
  address), so the clicks come from the live deck.
- 2026-12-10: a dark hairline at the slide's left and right edges, in poppler
  (grey) and in Ghostscript (white). Cause: Slidev's canvas is 980 × 552 (its
  height rounded up), not 980 × 551.25, so in an iframe 551.25 px tall it fitted
  the slide 978.2 px wide, 0.89 px from each side, over the iframe's white. An
  iframe of 980 × 552, or 1960 × 1104, holds the slide exactly
  (`iframe-fit.ts`). Fixed in `handout/page.ts`.
- 2026-12-10: with `VITE_PUBLIC_BUILD=1`, 6 of the 42 strings of more than 12
  characters in the private song lines are in the built deck's scripts, against
  42 of 42 without it; all 6 are also in `slides.md` (the public song titles).
- 2026-12-10: Part 2 (by a mistake in the split into parts, since fixed): 52
  pages, 37 s, 10.7 MB, pages of 960 × 360 pt. Part 3, after the fix: 2 pages
  (the section slide and Questions?, which shows the song titles, not the
  lines), 5.9 s with the build, 0.2 MB. The watch's still, at a device scale of
  2, is 1960 × 1104 px. A sample column (in a scratch script, not in
  `slides.md`): the earlier parts muted, the newest in ink, italics, an en dash,
  and a link that is still a link after the join (`join-links.ts`).
- 2026-12-10: the whole talk is the default (`pnpm handout`), as the user
  expects to use it most; `--part N` makes one part. The whole talk: 107 pages,
  81 s, 24 MB. Of that, 16.5 MB is images (11.3 MB the watch's stills at 1960
  px, 5.2 MB photos, each on every page of its slide's clicks) and the rest
  mostly fonts: 545 embedded fonts, a set for each page. Of the 112 images, 62
  differ (13.2 of 19.6 MB, as `pdfimages -all` extracts them).
- 2026-12-10: the join keeps one copy of each repeated stream
  (`handout/dedupe.ts`), the user's choice of the three options (the others:
  print each slide's clicks as one PDF, so that its pages share their fonts,
  about 12 MB estimated with the dedupe, with a risk of more than 16 WebGL
  contexts in one page; or the watch's stills at the canvas's size, about 8 MB
  less, but soft on a monitor). The whole talk: 12.8 MB, was 24.3 MB (-47%),
  more than the 5–6 MB of repeated images alone: the font programs and colour
  profiles that repeat went too. Each of the 107 pages, rendered by poppler at
  60 dpi, is the same to the pixel before and after (ImageMagick
  `compare -metric AE`: 0 on every page).

2026-12-13: `pdf.ts` checks every page's column before it prints any, and prints
six pages at once: part 1 in 16 s, not 43 s, with the same pages
(`docs/handout.md`, "Make a handout").

2026-12-14: the handout's build shows the private photos of the Women's Fashion
slide, with the talk's credits, and no song lines or titles:
`VITE_HANDOUT_BUILD=1`, in place of `VITE_PUBLIC_BUILD=1`. It fails with no
private photos. The user's choice: `../2026-12-11-womens-fashion/README.md`.

2026-12-14: the handout page on the dev server (`/handout/N`), and
`pnpm handout --check`, which full validation runs: `PLAN.md`, "The handout page
on the dev server, and `--check`".

2026-12-14: the handout page's chooser of a slide (O, as in the deck), and its
route's parameter renamed from `no` to `slide`: with `no`, Slidev sent
`/handout/100` to the deck's last slide, out of the page. The page's status and
chooser now sit in a `.slidev-layout`, where the palette's colours are set; they
had no colours before. `docs/handout.md`, "The handout page".

2026-12-16: on the user's request, clicks that only add to a slide, with nothing
that leaves, moves or is covered, share one page, at the last of them, not a
page for each click (`handoutPages`). Nothing on the slide dims on such a page,
and its parts are in ink. `docs/handout.md`, "One page for clicks that only
add".

2026-12-17: on the user's request, the column moved under the slide: option A of
`PLAN.md`, "The layout", in place of B. The user compared the two on a PDF of
the After Radium slide, and preferred the slide on top. The column is as wide as
the slide, and 60% as tall, its padding included ("for now"); the page is 8.5 in
wide (US Letter's width), 980 × 883 CSS px. With the 12 columns that the talk
then had (After Radium and Women's Fashion), the tallest needed 59% (325 px),
the next 57%. The handout page on the dev server follows, from the same
`page.ts`. `docs/handout.md`, "The page".

2026-12-20: on the user's request, each photo of Part 3 has a caption with a
link to its source, in a row between the slide and the text: a `> [!credit]`
block in the handout text. The other ways considered: all the credits with links
on the last page (a reader must look for them), the photo itself as a link
(nothing shows that it is one, and print loses it), and a tooltip (not known to
work in every PDF viewer; print and phones lose it). The line stands in the
column's top padding, so it takes no room: the fullest column of Part 3 had 67
px free under its text, padding included. In the same change, the walk that
finds each slide's clicks waits for each slide to load: without the wait, it
took the Pilot Watch slide to have no clicks, and the handout lost two pages
with no error. The wait adds 1 s. `docs/handout.md`, "A photo's caption" and
"Make a handout".

2026-12-20: on the user's request, a page grows when its text needs more than
the 60%, in place of a check that failed. The Racing Chronograph slide's two
pages, with all their text and sources, were 20 and 46 px too tall, and the user
wants no text or source cut for its size. Other ways considered: a taller column
on every page (more empty room on all the others), and a shorter text. No text
can now be too tall, so the checks of the columns, in the tool and on the
handout page, are gone. `docs/handout.md`, "The page".

2026-12-23: on the user's request, `handoutReplaces` also takes a list of
clicks: the column clears at each, and adds up between them. The Escapement
slide clears at click 8, where the topic turns to the two hands.
`docs/handout.md`, "The handout text".

2026-12-24: on the user's request, the handout page's status, help and list of
problems, in a rail on the right, are one line at the bottom: "Slide i / n",
"Click j / m", and how to go to another click or slide. Each problem has a line
of its own under it, only while there is one. `docs/handout.md`, "The handout
page".

2026-12-25: on the user's request, the talk uses the shared tool
`slidev-addon-handout`, from the repo slidev-tools, in place of its own
`handout/`. The tool came from that code (at `0a682cea`), so that the
Bogleheads talks can have a handout too. The options and the checks:
`handout/tasks/2026-12-25-shared-handout/PLAN.md` in that repo. The prototypes
in `tools/` import the old code: they run at `bc30bc3e`.

2026-12-28: the handout text is full sentences, not the bullet points of
`PLAN.md`: a rough guide to what the speaker says, not held to the standard of a
published article (`docs/handout.md`, "The handout text"). The user's decision.
