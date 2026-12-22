# Plan: a warmer Greenwich clock

The requests are in [instructions.md](instructions.md). The clock keeps
Greenwich's time on the Longitude From Time slide
([`docs/globe.md`](../../docs/globe.md), "The Longitude From Time slide"). The
user said that it looked like a clock in a school, and asked how to make it
warmer and closer to the talk's look. Then the user said that it must not show
gears, as the skeleton watch of the cover does: too busy.

## Why the clock looked institutional

- **It had no case.** A thin navy rim around a bare face is the outline of a
  school's wall clock. The talk's watch has a case in the muted wash, with
  muted lines.
- **Its face was the slide's paper.** Only the rim told the dial from the
  background, so the clock read as a cut-out, not as an object.
- **Its marks and hands were plain:** twelve stick ticks and two tapered
  hands. No mark had the character of a watch: no numerals, no hand shape.
- **A bold sans word was under the pivot.** A wall clock prints its maker's
  name there, so "Greenwich" read as a brand.

## The rules that every option kept

- **No movement.** The visual-language task chose a simple dial over the
  talk's watch because the movement is too busy at this size
  ([its README](../2026-10-30-part-2-visual-language/README.md), 2026-11-01),
  and the user said the same here.
- **The art's colours and strokes:** only the roles that the art has
  (`stem/docs/illustrations.md`, "The grammar"), and the 2, 3 and 4 px of the
  stroke ladder.
- **Text at 17 px or more,** the floor (`stem/docs/legibility.md`, "Text
  sizes"). So numerals need a dial larger than today's radius of 64 px.
- **The Earth's turn sets the hands** (`docs/globe.md`): any option keeps the
  hands on the canvas.

## Method

`evidence/mockups.ts` draws each option as an SVG over a screenshot of the
slide at click 2 (2 p.m.), with the old clock painted out, in Ledger's values
and the talk's fonts. `evidence/measure.py` measures two things:

- **Detail:** the pixels where the brightness changes by more than 40 levels,
  in the slide's top-left 190 × 250 px at 2×, as a multiple of today's. It is a
  rough measure of how busy a clock is. The globe's edge is in the same place
  in each picture, so the differences are the clock's.
- **Gap to the globe:** slide px from the clock's outline, or from its word
  under it, to the globe's edge.

These are mockups, not the renderer: Chromium only, at click 2 only.

## The options, ranked

1. **Pocket watch, light dial** (`b3`): a case, bow, pendant and crown in the
   watch case's colours; a cream dial with Fraunces numerals, one track circle
   and a mark at each five minutes; a blued spade hour hand and a poker minute
   hand, in navy; "Greenwich" under the watch. Detail 2.66×, gap 37 px, 218 px
   tall. For: the warmest; a sailor carries a watch, and nobody carries a wall
   clock; the numerals are in the title's type; it leads to "How Accurate Did
   the Watch Need to Be?" and to H4, a pocket watch. Against: the largest
   footprint (the gap was 88 px); the word leaves the dial; the most to build.
2. **The talk's watch dial in a pocket case** (`e`): the cover watch's pale
   blue chapter ring, navy batons and dagger hands, in the case and bow of 1.
   Detail 2.68×, gap 47 px. For: the pocket watch's shape, with the dial that
   the audience saw in Part 1. Against: the blue ring is cooler than a cream
   dial; a modern dial on an 18th-century object.
3. **The talk's watch dial, round** (`a`): as 2, with no bow. Detail 2.45×, gap
   61 px. For: closest to the cover; the least detail of the strong options.
   Against: it can still read as a stylish wall clock.
4. **Pocket watch, full minute track** (`b2`): 1 with two track circles and a
   tick for each minute, as on a railroad watch. Detail 3.30×: the 48 minute
   ticks add a quarter more than 1.
5. **Least change** (`d`): today's clock with a case band, navy batons and navy
   dagger hands. Detail 1.44×, gap 80 px. For: least detail and work. Against:
   still a wall clock, a warmer one.
6. **Pocket watch, Roman numerals** (`b`): as 4, with radial Roman numerals, as
   on many 18th-century dials. Detail 3.57×. Against: the numerals crowd the
   dial (IIII and VIII touch the track and their neighbours), and VI is upside
   down.
7. **Ship's chronometer in its box** (`c`): the Roman dial in a bezel, in a
   square box with four screws. Detail 4.03×. Against: it reads as an
   instrument panel; its corner is 15 px from the globe.

**The user chose 1.** The page that the user saw is `evidence/options.html`.

## The build

The clock is in `globe/noon.ts` (`CLOCK_PARTS`, `clockMeshes`) and
`components/NoonSky.vue`; `docs/globe.md` gives the rules. Found while it was
built:

- **The track is solid muted, not ink at 0.5.** In the renderer, a circle of
  ink at 0.5 showed a dark dot at each join of its segments, as the meridians
  did (`docs/globe.md`). The mockup's SVG has no joins.
- **The hands have an edge in their own navy.** The renderer antialiases its
  lines but not its faces (the WebGL planning task, section 5: almost every
  face's edge is under a line). The hands, the pivot and the eye had none, and
  their edges were jagged. A 2 px line around a face 1 px smaller keeps their
  size.
- **The five-minute marks end square against the track.** The renderer gives
  every line round ends, and each mark's outer end went 0.5 px past the track.
  Now its round end stops at the track's centre, and the track, drawn after
  the marks, hides it. The other ways: a mark as a face is jagged, as the
  hands were, and a square end for lines is a change to the house renderer.
- **The hands stop short of the numerals.** The numerals are SVG over the
  canvas, so a hand that reached them would pass under them. The minute hand is
  37 px, and the numerals start at 38.5 px; a test checks it
  (`globe/globe.test.ts`).
- **In the article's figure,** the clock stays left of the globe, 4 px inside
  the slide's left edge: the case is 81.5 px in radius with its line. Level
  with Greenwich's dot, as before, the case was 11 px from the globe. So the
  clock moves up until the case is 20 px from it, about 30 px above
  Greenwich's height, and the figure is about 28 px taller
  (`evidence/built/figure.png`).

## Limits

- **The clock is still nearer the slide's edges than the globe:** its case is
  18.5 px from the left edge and its bow 22 px from the top, and it is 37 px
  from the globe (88 px before). The user asked about the slide's cohesion
  (request 4), then said that the larger clock helps. No layout was mocked.
- Checked in Chromium only, in the built deck and on the dev server.
