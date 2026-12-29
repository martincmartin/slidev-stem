# The live watch and the diving board

**Covers:** this talk's live art: the skeleton watch in WebGL (its files, its
design, the escapement's contacts (the solved tick), what each new layer needs,
how a slide shows it: pieces, views and moves, the frontmatter keys, the lume on
the Reading a Watch in the Dark, World War I slide, the explorer, line widths
when zooming, its measured budgets) and the diving board on the Hairspring
slide. **Read before** you change `watch/`, `art/`, the watch's frontmatter,
`global-bottom.vue`, `slide-bottom.vue`, the diving board, or the slides that
show them. The rules for WebGL art in any talk are in
[`stem/docs/webgl.md`](../../docs/webgl.md); read it first for `webgl/`.
**Tasks:**
[`2026-12-02-escapement-contacts`](../tasks/2026-12-02-escapement-contacts/PLAN.md)
(club teeth, pallet stones of their own, and a solved tick),
[`2026-12-03-energy-flow-slide`](../tasks/2026-12-03-energy-flow-slide/PLAN.md)
(the club's lean, the draw and its recoil, the banking pins, and the backup
slide on the escapement's energy),
[`2026-11-30-hand-rocked-fork`](../tasks/2026-11-30-hand-rocked-fork/PLAN.md)
(the pallet fork, rocked by hand, with the balance away),
[`2026-11-27-escape-hand`](../tasks/2026-11-27-escape-hand/PLAN.md) (the hand on
the escape wheel, and its ghost),
[`2026-11-05-radium-girls`](../tasks/2026-11-05-radium-girls/PLAN.md) (the lume,
and the dark slide that shows it),
[`2026-10-13-hand-periods`](../tasks/2026-10-13-hand-periods/PLAN.md) (the Ticks
and Turns slide, now removed: how often each hand turns),
[`2026-10-13-recap-hands`](../tasks/2026-10-13-recap-hands/PLAN.md) (the hands
hidden from the Whole Watch slide's slow stops),
[`2026-10-13-arbor-seams`](../tasks/2026-10-13-arbor-seams/PLAN.md) (a line
where an arbor comes up through a face),
[`2026-10-09-motion-works`](../tasks/2026-10-09-motion-works/PLAN.md) (the
motion works, and the Hour Hand slide),
[`2026-10-10-gears-callouts`](../tasks/2026-10-10-gears-callouts/README.md) (the
Gears slide's callouts, in place of its text cues),
[`2026-10-09-gears-text-flash`](../tasks/2026-10-09-gears-text-flash/PLAN.md)
(inverse cues after the Gears text),
[`2026-10-07-watch-primitives`](../tasks/2026-10-07-watch-primitives/PLAN.md)
(named pieces, fitted views, one rule for every move),
[`2026-10-07-gears-slide`](../tasks/2026-10-07-gears-slide/PLAN.md) (the Gears
slide; the free spin for any slide; a narrow picture centred in the left 60%),
[`2026-10-07-tick-tock-words`](../tasks/2026-10-07-tick-tock-words/PLAN.md) (the
words at each strike),
[`2026-10-06-validation-speed`](../../tasks/2026-10-06-validation-speed/PLAN.md)
(print readiness and validation scheduling),
[`2026-10-04-balance-rim-marks`](../tasks/2026-10-04-balance-rim-marks/README.md)
(radial screws that show the rim's swing),
[`2026-10-04-rest-shape-final-review`](../tasks/2026-10-04-rest-shape-final-review/README.md)
(final selection, cleanup, and review),
[`selection-and-layering`](../tasks/2026-10-04-leader-path-comparison/selection-and-layering/README.md)
(the selected leader and reference paint order),
[`2026-09-24-cover-watch`](../tasks/2026-09-24-cover-watch/PLAN.md) (a skeleton
watch on the cover),
[`2026-09-25-eta-6497-orientation`](../tasks/2026-09-25-eta-6497-orientation/PLAN.md)
(the layout of the movement),
[`2026-09-25-zoom-to-hairspring`](../tasks/2026-09-25-zoom-to-hairspring/PLAN.md)
(the opening: zoom, fade, tilt),
[`2026-09-26-zoom-line-contacts`](../tasks/2026-09-26-zoom-line-contacts/README.md)
(parts touch in the model, not through ink),
[`2026-09-28-webgl-planning`](../tasks/2026-09-28-webgl-planning/PLAN.md),
[`2026-09-29-webgl-watch`](../tasks/2026-09-29-webgl-watch/PLAN.md) (the build,
the budgets),
[`2026-09-29-geometry-problems`](../tasks/2026-09-29-geometry-problems/instructions.md)
(pallet stones, the balance's rim),
[`2026-09-30-flexing-ruler`](../tasks/2026-09-30-flexing-ruler/PLAN.md) (the
ruler that the diving board replaced),
[`2026-09-30-flash`](../tasks/2026-09-30-flash/PLAN.md) (the balance flash),
[`2026-10-01-raised-escapement`](../tasks/2026-10-01-raised-escapement/README.md)
(the lower oscillator and upper roller),
[`2026-10-03-pool-edge`](../tasks/2026-10-03-pool-edge/PLAN.md) (the pool-edge
comparison), and
[`2026-10-03-rest-shape`](../tasks/2026-10-03-rest-shape/PLAN.md) (the rest
outline and its callout), and
[`leader-correction`](../tasks/2026-10-03-rest-shape/leader-correction/PLAN.md)
(the leader's contrast), and
[`2026-10-04-leader-path-comparison`](../tasks/2026-10-04-leader-path-comparison/PLAN.md)
(whole-path routing, the single curl edge, and the original-path comparison).

## The files

| Path                                                                     | What it holds                                                                                                                                                                                                                                                                                                                              |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `webgl/scene.ts`                                                         | the types of a scene: `INKS`, meshes, lines, silhouette edges, holdouts, groups, views, pieces, the palette; `checkScene`, `checkPalette`                                                                                                                                                                                                  |
| `webgl/renderer.ts`, `mesh.ts`, `stage.ts`, `stills.ts`                  | the renderer; extrusions, ribbons and their triangles (earcut); the stage (renderer, model and frame loop); the stills                                                                                                                                                                                                                     |
| `webgl/timeline.ts`                                                      | the choreography, with no DOM: the one rule for every move (fades, camera, tilt), and the flash; the durations                                                                                                                                                                                                                             |
| `webgl/math.ts`, `checked.ts`, `polygon.ts`                              | matrices; `at` and `check`, for what is a bug if it is false; points and closed polygons in the plane: turns, edges, areas, inside, distance, and the samples that a straight blend can drop (`keptSamples`)                                                                                                                               |
| `webgl/svg.ts`                                                           | the scene face-on as an SVG that animates by SMIL alone, for a picture with no WebGL: the article's featured image ([article.md](article.md), "The featured image")                                                                                                                                                                        |
| `webgl/probe/`                                                           | a page with one canvas and `window.watchProbe.render(options)`, for the pixel and fade checks; `checks.ts`: `window.webglChecks()`, the renderer's browser checks                                                                                                                                                                          |
| `art/probe.ts`, `watch-stills.ts`                                        | build the probe page and draw frames on it in Chromium, as PNGs; the stills for the legibility checks (`pnpm art:stills`)                                                                                                                                                                                                                  |
| `art/pixel-regression.ts`                                                | the frames to compare before and after a change to `webgl/`, and their comparison                                                                                                                                                                                                                                                          |
| `art/browser.ts`                                                         | the three engines, and a built deck or page served to them offline, at a secure origin, each page in a fresh context                                                                                                                                                                                                                       |
| `art/print-check.ts`, `privacy-check.ts`                                 | each printed page's watch and board against the live slide's (`pnpm art:print`); the cover and a paused article voyage work with canvas pixel reads blocked (`pnpm art:privacy`)                                                                                                                                                           |
| `watch/design.json`                                                      | written by `art/watch_design.py`; never edit by hand. `art/watch_design.py --check` compares what the file means, not its bytes (`pnpm format` rewrites its spacing)                                                                                                                                                                       |
| `watch/design.ts`, `path.ts`, `shapes.ts`, `generate.ts`                 | read and check the design; outlines; the meshes, heights, pieces and their extents, the named views, `fittedView`                                                                                                                                                                                                                          |
| `watch/teeth.ts`, `teeth.test.ts`                                        | the teeth: cycloidal wheel teeth and the pinion leaves they mesh with, also a few at a time (a span); tests that each pair meshes without overlap                                                                                                                                                                                          |
| `watch/palette.ts`                                                       | which theme variable colours each ink; `slidePalette()` reads them from the page, as a slide's classes change them, and the browser works out a recipe (`color-mix()`)                                                                                                                                                                     |
| `art/reference_palette.py`                                               | the reference palette, Ledger, for the scripts that write files (`diving_board.py`, `favicon.py`), whichever palette the talk loads; with `--json --css`, any palette's roles, for `wordpress/featured.ts`: it works out each recipe as the browser does                                                                                   |
| `watch/model.ts`, `state.ts`, `stills.ts`, `instance.ts`                 | the mechanism, the balance's settle, the fork rocked by hand, slow motion of a tick, the train's free spin and the escape wheel's ghost hand; frontmatter to state; the stills; the page's art, `loadedArt()`: the watch, and the globe if the page shows it, in one scene (`watch/art.ts`; [globe.md](globe.md), "The globe in the deck") |
| `watch/mainspring.ts`                                                    | the Mainspring slide's story: the key, the spring's wind and the time-lapse, at each moment                                                                                                                                                                                                                                                |
| `watch/deck.ts`, `deck.test.ts`                                          | slides.md as Slidev reads it, for the tests; the check that every slide's pieces and view exist                                                                                                                                                                                                                                            |
| `watch/explorer/`                                                        | the [explorer](#the-explorer): a page to choose a view and its angles, with a camera that you move, and the deck's poses and speed-ups (`deck-poses.ts`); `pnpm explore` serves it                                                                                                                                                         |
| `watch/whole-watch.ts`, `watch/lapse.ts`                                 | the Whole Watch slide's views, made from the touches; the time-lapse's clock at a speed-up ([The Whole Watch slide](#the-whole-watch-slide))                                                                                                                                                                                               |
| `watch/escapement.json`, `escapement.ts`                                 | the fork's turn from bank to bank and the train's turn in each tick, as tables; written by `art/escapement-motion.ts`, never by hand; read and checked at load ([The escapement's contacts](#the-escapements-contacts))                                                                                                                    |
| `watch/escapement-shapes.ts`                                             | the escape wheel's, the fork's and the jewel's outlines, for the drawing and the solve                                                                                                                                                                                                                                                     |
| `art/escapement-motion.ts`, `escapement-frames.ts`                       | the solve of each tick, which writes `escapement.json` (`--check` compares what it means); close-up frames of a tick, in Chromium                                                                                                                                                                                                          |
| `watch/at-rest.ts`                                                       | the meshes in the world at rest, and a face's heights over an outline, for the tests that check where parts are against each other                                                                                                                                                                                                         |
| `global-bottom.vue`, `slide-bottom.vue`                                  | the live canvas and the live diving board, and the kind of each move; the still and the posed board on each printed page                                                                                                                                                                                                                   |
| `components/FigureLayer.vue`, `webgl/shared.ts`, `atlas.ts`              | in a figure of the article, the layer: the watch at the figure's click, drawn by the one renderer that the page's figures share, each at its place on a sheet ([article.md](article.md))                                                                                                                                                   |
| `watch/article.ts`                                                       | the article's rules for this talk: each slide's default figures, a picture's key and box, the marks, a slide's `article` settings ([article.md](article.md))                                                                                                                                                                               |
| `watch/board.ts`, `components/DivingBoard.vue`                           | the board's frontmatter to its target, and its clock (`BoardClock`); the component that inlines the SVG and sets its time                                                                                                                                                                                                                  |
| `watch/navigation.ts`, `slide-state.ts`                                  | a step forward, a step back or a jump; `window.slideState()` for `tools/navcheck.ts` ([`navigation.md`](../../docs/navigation.md))                                                                                                                                                                                                         |
| `watch/callouts.ts`, `components/WatchCallout.vue`                       | where the slides' leaders end, on the slide (`escapementMarks`, `gearsMarks`, `gearTrainMarks`); a callout: a label, and a leader from one of its words                                                                                                                                                                                    |
| `watch/pushes.ts`, `keeps-swinging-view.ts`, `components/PushArrows.vue` | the Keeps Swinging slide: where one part pushes another at each moment, and its view; the live layer of the arrows and their lines ([The Keeps Swinging slide](#the-keeps-swinging-slide))                                                                                                                                                 |
| `components/TickTock.vue`                                                | the words "tick" and "tock" each time a tooth lands on a pallet stone, in the watch's layer; where they start (`stoneStrikes` in `watch/callouts.ts`)                                                                                                                                                                                      |
| `components/TimeScale.vue`                                               | the time scale: the mechanism's speed-up, live, in the watch's layer, as "1440×" or "50× slower" (`watch/time-scale.ts`) (`watchTimeScale`; [The Whole Watch slide](#the-whole-watch-slide))                                                                                                                                               |
| `types/`                                                                 | small `.d.ts` files, mapped by `tsconfig.json` `paths` to `@slidev/client` and the internals that the article uses. `vue-tsc` would otherwise check Slidev's own source, which fails our strict settings.                                                                                                                                  |

## A new layer

A layer is a part of the picture that the live layer (`global-bottom.vue`) draws
with the watch, with a state at each click: the diving board, "tick" and "tock",
the pushes' arrows, the time scale, the story maps. Each part of the deck below
reads every layer. When you add a layer, or a new kind of state to one, go
through each of them in the same change:

- **The press** (`global-bottom.vue`): `showEndDelay` and `pressJumps` wait for
  the layer's change, and only for a change. A step that changes nothing, and a
  jump, end at once.
- **A step back** plays the step forward reversed, and a jump shows the target
  at once ([`stem/docs/navigation.md`](../../docs/navigation.md)).
- **`slideState`** (`watch/slide-state.ts`): the layer's `settled` and
  `continuous` fields, so that `navcheck` sees it
  ([`stem/docs/navigation.md`](../../docs/navigation.md)).
- **An article's figure** (`components/FigureLayer.vue`,
  [article.md](article.md)): the layer on the figure's time (`figure.now`) and
  in `busyUntil`; in `still`, so that a figure where nothing moves has no pause
  button; a pause that stops what loops; and the figure's crop (`pictureBox` in
  `watch/article.ts`).
- **A still** (`slide-bottom.vue`): the layer at its click, settled, for print
  and the overview.
- **The deck's names**: a test that resolves each name that a slide gives the
  layer, at every click (`watch/deck.test.ts`).
- **The explorer** (`watch/explorer/`) offers only the poses that its scene
  draws.

## Changing the design

Edit `art/watch_design.py`, then run `uv run art/validate_watch_design.py`. It
checks the Python and the layout (meshing, clearances), and writes
`watch/design.json`. To move the wheels, run `art/search_watch_layout.py` first.
`uv run ../tools/validate.py` does not run it: run it yourself after each change
to the design.

## The layout of the movement

**The main focus of a slide is on its left.** The audience looks left first, so
a slide's picture goes on the left and its callouts and text go on the right.
The Hairspring slide follows it: the hairspring is at slide x 275
(`HAIRSPRING_TARGET` in `watch/generate.ts`), and the diving board is shifted
left with it.

Therefore the train runs from the hairspring to the fourth wheel from left to
right, so that the image stays on the left of each slide and the callouts on the
right. The centre wheel is at the watch's centre. The third wheel, fourth wheel,
escape wheel, fork and balance are the mirror image of an ETA 6497's layout
about the vertical line through the centre, then turned about the centre until
the balance is at 11 o'clock. The barrel is at `BARREL_ANGLE`, as near 5 o'clock
as the third wheel allows: the third-barrel gap must stay 12 +/- 1 px. The hands
still turn clockwise: the layout moves the arbors, not the turning directions.
`art/watch_design.py` holds the numbers, and `LAYOUT` the angles.

The seconds-hand cap and the centre cap use the subject wash for their faces and
the subject colour for their outlines (`dialSolids` in `watch/generate.ts`).

The minute wheel is at `minute_angle` in `LAYOUT`, about 10:40. It is above the
train, so only the chapter ring limits it, and the search does not move it. At
10:40 it covers nothing of the train that the hour wheel does not
([The motion works](#the-motion-works)).

The cover has the watch case on the right and the title on the left, as it did
before: the layout changed only what is inside the case.

Use the ETA reference for the gross layout. Choose individual part details for
clear motion and fit with the drawing style.

## Paper discs

A wheel over another wheel looks solid, as in the 2D art: through its spoke
openings the paper shows, not the wheel under it. A paper disc does this: a
holdout ([webgl.md](../../docs/webgl.md), "Holdouts") at the wheel's bottom, in
the wheel's piece, so it shows and fades with the wheel (`paperDiscs` and
`paperDiscMesh` in `watch/generate.ts`).

- **Which wheels have one:** each wheel that covers a wheel under it. In the
  train's stack, a wheel covers each wheel below it that reaches inside its root
  circle; the one-step wheel covers the fourth wheel; the motion works and the
  one-step hour wheel cover the train. A disc hides all that is under it: the
  hour wheel's also hides the cannon pinion and the minute wheel. The train's
  discs go out to the root circle, and the motion works' to half way across the
  rim.
- **Each covering wheel stands `STACK_GAP` above the wheel under it**, in the
  train and in the motion works: twice `HOLDOUT_TOLERANCE`, so the line test
  hides the lower wheel's lines too. A pinion reaches across the gap to the top
  of the wheel that drives it. The six levels raise the hands by 0.375 px. A
  real watch has this clearance.
- **A disc ends at the case's inside** (the bezel's radius, less `FLATNESS`: the
  case's wall is flattened, so its sides are up to that inside the circle): the
  one-step wheel reaches past the case, and its disc must not hide the crown's
  outline. So the discs are in the watch's group, which does not move, not in
  their wheels' groups: a disc that the case cuts is not round.
- **Nothing that a click shows rises through a paper disc that it shows**
  (`deck.test.ts`): it would show in the wheel's openings. For this, the barrel
  arbor ends level with the barrel's top
  ([The Hour Hand slide](#the-hour-hand-slide)). `generate.test.ts` checks that
  each disc is flat, at its wheel's bottom and inside the case, and that the
  parts under it stand more than `HOLDOUT_TOLERANCE` below it. Both tests clip
  each face to the disc's outline (`Outline` in `watch/at-rest.ts`), so a face
  that crosses the disc with no corner inside it counts. They check the watch at
  rest: a part that turns and is not round about its axis is checked only where
  it is at rest.
- **Not an oversight: no clip discs.** Before the paper discs, a lower wheel was
  hidden inside a vertical cylinder about the wheel above. At a tilt, the
  cylinder slid against the openings: up to 3 px at 20°, and 8 px at 45°, at the
  motion works
  ([`2026-10-11-paper-discs`](../tasks/2026-10-11-paper-discs/PLAN.md)).

## The teeth

Every wheel that drives a pinion has watchmaker's cycloidal teeth. The face is
an epicycloid drawn by a circle with half the pinion's pitch radius. The flank
is radial. A tooth is half the pitch wide. `watch/teeth.ts` makes the outlines.

The tip and root circles are `outer` and `inner` in `watch/design.ts`. The
layout's clearance checks use these circles, so the teeth must not extend beyond
them. A pinion leaf has radial flanks and a round end. Its width on the pitch
circle is `TOOTH_FORM.leafWidth` modules. The gaps between the leaves go deeper
than the wheel's tips reach. For example, the 4-leaf pinions have about 0.3
modules of clearance. When the view is zoomed in, white then shows between a tip
and the root, as on a real pinion. With no clearance, the two lines would touch,
and the tooth would seem to hit the bottom.

`ToothForm.faceSegments` must be a positive integer. `leafWidth` must be finite
and positive; `contactSlack` must be finite and nonnegative. The tooth functions
reject invalid settings before they make an outline.

Each pinion turns back against its motion by half the backlash, less
`TOOTH_FORM.contactSlack`. This puts its leaves against the driving flanks. The
wheel always drives, so only that side must keep contact. `watch/teeth.test.ts`
turns each pair through one tooth. It fails on overlap or a driving-side gap
wider than the ink can cover. It also checks that each pinion leaf has four
corners. Each round end uses one semicircular arc to prevent a false corner at
its tip.

`wheelToothShapes` and `pinionLeafShapes` draw some of the teeth or leaves, each
a closed outline of its own, closed along the root circle. `meshedSpan` finds
teeth next to each other in the middle of the mesh at the train's start, and the
leaves that they drive. The ratio is whole, so a tooth drives the same leaf at
every turn. `watch/teeth.test.ts` turns the pair through the mesh, and fails if
a tooth of the span touches a leaf that is not its own.

**In the motion works, each pinion drives a wheel.** The shapes are the same:
the pinion's radial flank and the wheel's epicycloid face come from one rolling
circle, half the pinion's size, so they work in both directions. Only the
backlash moves: the driven wheel turns back by half of it, not the pinion
(`drivenWheelTeeth`, `drivingPinionLeaves`). The leaf's round end is not shaped
to drive, so the contact opens a little as each tooth leaves: the test allows
0.4 px there, not 0.3 px (`MAX_DRIVEN_GAP` in `teeth.test.ts` says why).

**The arbors that carry a pinion have one radius, `ARBOR_RADIUS`.** Two limits
set it:

- **The wheel tips.** In a 4-leaf pinion, the wheel tips reach to $r \approx
  2.5$ (the pinion's pitch radius less the wheel's `depth`). A thicker arbor
  cuts into the tips. `watch/generate.test.ts` fails if a tip reaches more than
  0.05 px into the arbor: on the screen, that much is inside the arbor's
  outline.
- **Legibility.** The outline stays 2 px wide at every zoom, so a thinner arbor
  fills with ink at the smallest scales. For example, the Gear Train slide's
  click 1 is at scale 0.8.

**Not an oversight:** a 4-leaf pinion's root circle ($r \approx 1.7$–$2.1$) is
inside its arbor. So each leaf's flanks run into the arbor's wall, and
[seam lines](#where-an-arbor-comes-up-through-a-face) show where they meet. The
wheel tips must reach into the gaps, so the root cannot move out past the arbor.

The escape wheel's club teeth are separate: they act on the pallet stones.
`escapeOutline` in `watch/shapes.ts` makes them
([The escapement's contacts](#the-escapements-contacts)).

**Not an oversight:** the pinion has no cycloidal face, and wheel tips stop at
the tip circle. Engineering cycloids on both gears looked less like a watch;
full pointed tips changed the layout's circles.

## Where an arbor comes up through a face

The renderer draws each solid's own edges, and no line where two solids cross
([`webgl.md`](../../docs/webgl.md), "Which edges have a line"). So where an
arbor comes up through a face, the model adds the line:

- **A seam.** Each function that makes such a face adds a `Seam` to the `Kit`:
  the face, and the line on its top. When the heights are known, `seamMesh`
  makes a decal of it on the face's top. The faces are the pinions of the train,
  the cannon pinion (the centre arbor), the minute pinion, the hour wheel (its
  pipe), the one-step hour wheel (its arbor, in `oneStepHourMeshes`) and the
  collet (the balance staff).
- **On a pinion, only on the leaves.** If the pinion's root circle is outside
  the arbor, the line is the arbor's circle (`pinionSeam` and
  `drivingPinionSeam` in `watch/teeth.ts`). If it is inside, as on a 4-leaf
  pinion, the arbor goes on down to the wheel in each gap. Then the line is an
  arc across each leaf, between its flanks. Each arc also has a vertical line at
  each end, from the pinion's bottom to its top: the crease where the flank
  meets the arbor (`endLines`). This is the line that a larger pinion draws at
  the corner of its root and its flank.
- **In the face's piece.** A seam shows, dims and flashes with the face, not
  with the arbor. The Hour Hand slide shows the minute arbor one click before
  the minute pinion, and the Escapement slide shows the escape arbor with no
  pinion. An arbor that stands on a part (the fork, the barrel and the one-step
  wheel) has its own bottom edge there, and needs no seam.

`watch/generate.test.ts` checks each seam: its piece, its height and its
creases. `watch/teeth.test.ts` checks that a seam lies on its pinion's leaves
and ends on their flanks.

## Oscillator geometry and framing

The balance wheel sits below the hairspring. The roller sits above the spring.
The pallet stones and escape teeth have the same bottom and top heights. The
jewel rises from the roller to meet the pallet fork at escape-wheel height. The
jewel is a D, as in a Swiss lever: a circle with a flat that faces the fork. It
is as wide as its circle, so it fits the fork's notch as a round jewel would.
`JEWEL_RADIUS` and `JEWEL_FLAT_OFFSET` in `watch/escapement-shapes.ts` hold its
size. The staff connects the balance hub, collet, and roller. The spring's outer
end attaches to the fixed stud. The case extends below the balance. The train
and fork keep their meshing heights. `watch/generate.ts` computes these heights
from the fork and the parts' thicknesses.

The hairspring view keeps its on-slide target and zoom when the oscillator
height changes. Its camera pivot uses the spring's midpoint in height. Thus the
spring stays at its target as the view tilts. `watch/generate.ts` holds the
target and zoom.

On the Hairspring slide, the roller flashes with the oscillator before the zoom.
Then it fades with the balance, jewel, staff, fork, and other mechanism parts.
Only the hairspring, collet, and stud remain visible, so the roller does not
cover the coils. The slide's `art` and `artFlash` lists control this.

## The escapement's contacts

The article text says that the escape wheel pushes the fork, and the fork pushes
the balance. So in each tick the parts touch in the order of a Swiss lever
escapement, and no part goes into another, also in slow motion. Read this before
you change a tooth, a stone, the fork's outline, the jewel, the bank, the
banking pins or the timing. The options and the evidence are in
[`2026-12-02-escapement-contacts`](../tasks/2026-12-02-escapement-contacts/PLAN.md),
and for the club's lean, the draw and the banking pins in
[`2026-12-03-energy-flow-slide`](../tasks/2026-12-03-energy-flow-slide/PLAN.md).

- **The phases of a tick.** The jewel comes into the fork's notch and turns the
  fork. The corner of the locked tooth slides along the stone's locking face,
  and the stone pushes the wheel back a little (unlocking, and the recoil). At
  the stone's let-off corner, the tooth starts to push: its club slides along
  the stone's impulse face, and the fork moves ahead of the jewel and crosses
  the notch's play (the cross), until its other wall meets the jewel (the kick)
  and pushes it (impulse). The tooth leaves the stone, and the wheel turns free,
  about 3° to 4°, until a tooth lands on the other stone (the drop, and the
  tick). The fork then runs on to its bank, and the wheel creeps on to its whole
  beat.
- **The club tooth** (`escapeOutline`; `CLUB_TOOTH` in `art/watch_design.py`)
  has its locking corner `rise` below the tip circle and its heel on it. Its
  short front face, the locking face, runs from the locking corner down to its
  chin, `club_lean` from the radius: the club overhangs the straight stem, as on
  a real club tooth. So a locked tooth touches its stone with its corner only,
  and opens from it in a clear V, 13° to 16°. The club leans more than a
  textbook tooth's 24°: the draw tilts the stone the same way, and a V of 7° to
  10° looked like a mistake. Its back is undercut, so that the entry stone
  clears the tooth behind it.
- **The stones are solids of their own** (`pallet_stone`), in the "pallet fork"
  piece, each in a cup at the end of its arm. The locking face is straight. At
  the bank where the stone locks, it runs through the locked tooth's corner,
  turned `STONE.draw` (12°) from the circle about the fork's pivot.
- **Draw, and the recoil.** The tooth's push on a locking face is at right
  angles to the face. With draw, it misses the fork's pivot by 5 to 6 px, on the
  side that holds the fork on its bank, against a banking pin. To unlock, the
  jewel pulls the stone out against the push, and the wheel turns back, about
  0.7° to 1.2° (`tasks/2026-12-03-energy-flow-slide/tools/lock_v.py`). Draw
  needs this recoil: with rigid parts, a push that holds the fork on its bank
  must push the tooth back when the fork leaves the bank.
- **Not an oversight: the whole train recoils.** The mainspring keeps each
  driving tooth against its leaf, so a mesh's play is on the tooth's other side,
  and a pinion that turns back pushes the wheel that drives it. The fourth wheel
  and the seconds hand turn back by half the escape wheel's recoil. On the
  Escapement slide the escape wheel's tooth tips move back about 2 slide px, and
  the escape hand's tip about 2.6.
- **The banking pins** (`BANKING_PINS` in `art/watch_design.py`; the piece
  `banking pins`) stand beside the lever, near the pivot, in muted: what holds
  the subject. The lever rests on one at each bank
  (`art/escapement-motion.test.ts`). Farther along the lever, the balance's
  screws would sweep under them. Only a slide that names the piece shows them
  (`inAll: false`).
- **Not an oversight: the bank stays ±9°**, about twice a real lever's, so that
  the audience sees the rock.
- **The motion is solved once, not in the browser.** `art/escapement-motion.ts`
  steps each tick at 0.05 ms: the jewel pushes the fork, and the wheel turns
  until a tooth touches a stone, or back where the stone pushes it. It writes
  how far the fork has turned from one bank to the other, and the train's turn,
  as small tables in `watch/escapement.json`; the banks stay in `design.json`
  alone, and each tick's start and end are its tables' first and last times.
  Each tick also gives the times of its phases: the let-off (`impulse`), the
  `kick`, the `drop` and the `strike`; the fork's arrival at its bank (`bank`)
  is its table's first time at 1. `phaseAt` in `watch/escapement.ts` names the
  phase at any moment, for the Keeps Swinging slide's arrows. The tables always
  keep these, and the fork's arrival at its bank. `watch/escapement.ts` reads
  and checks them, and `watch/model.ts` interpolates them
  (`BalanceClock.windowAfter`, `stepper`, `strikesBetween`). A phone does no
  more work than before.
- **After a change to a shape, write the file again:** `art/watch_design.py`,
  then `node art/escapement-motion.ts`. `pnpm art:generated` runs it with
  `--check`, which compares what the file means. The solve fails if the fork
  cuts into the wheel, or if the jewel pushes the fork off its bank between
  ticks.
- **The tests play the model's motion** (`art/escapement-motion.test.ts`): no
  part goes into another by more than 0.05 px, the train goes back only while
  the fork unlocks it, by the recoil, a tooth stays on its stone while the fork
  unlocks it, a tooth lands on the other stone after a drop, only the jewel or a
  tooth moves the fork, a jewel moved by hand
  ([The fork, rocked by hand](#the-fork-rocked-by-hand)) never goes into the
  fork, and the lever rests on a banking pin at each bank.
- **Each stone fits its cup.** The cup's sides are on the lines of the stone's
  face and back (`on_back` in `pallet_stone`): no gap and no overlap at the
  cup's mouth, at any zoom. The layout's clearances (`fork_polygons`) measure
  the stones too: each stands out of its arm.
- **To look at a tick:** `node art/escapement-frames.ts OUT_DIR` writes close-up
  frames of a tick; `--scale` and `--centre=X,Y` (watch px from the watch's
  centre; write it with `=`, for a negative X) zoom on a stone. The explorer has
  slow motion ([The explorer](#the-explorer)).
- **The ink.** The impulse jewel and both stones are rubies: a line in the
  jewel's ink on a fill in its wash (the paint roles `jewelLine` and `jewelWash`
  in `watch/generate.ts`; the palette's `jewel` and `jewel-wash`,
  [`theme.md`](../../docs/theme.md), "The pairs"). Each jewel then shows its
  outline and its wall, and a part in front of it, such as the fork's prong at
  the impulse, stops at its edge. Not an oversight: in the subject, solid and
  with no line, a jewel was one flat shape, and the prong seemed to dig into it
  ([the task](../../tasks/2026-12-04-jewel-colours/PLAN.md)).

## The Balance Wheel slide

The Balance Wheel slide has the same view, tilt and swinging hairspring as the
end of the Hairspring slide. It adds the balance wheel and its staff to the
Hairspring slide's pieces. Entering it, they fade in (not the roller or the
jewel) while the rest shape of the Hairspring slide (the dashed line, the
callout and its leader) fades out. The Balance Wheel slide has no code for this.
It has no `board` key, so the live board's target there is "off", and the
board's layer fades its rest shape out in `FADE_SECONDS`, as long as the watch's
fade (`--watch-fade`, set by `global-bottom.vue`). The article has no watch
layer, so there the board uses its own fallback, the same 0.8 s. This is not an
oversight: set on every page, `--watch-fade` would make the article's
`after-watch-fade` text wait 0.8 s
([the task](../tasks/2026-11-21-simplify-served-code/PLAN.md)). Going back from
3 to 2 fades it in again while the wheel fades out, and from 4 to 3 nothing
changes ([`navigation.md`](../../docs/navigation.md)). A printed page of the
Balance Wheel slide has no board.

## The Escapement slide

The Escapement slide shows the whole path from the escape wheel to the balance,
except the escape wheel's pinion, at `artTilt: 20`, in a fitted view
([Fitted views](#fitted-views)). At click 1 the escape wheel spins alone
([The escape wheel spins alone](#the-escape-wheel-spins-alone)). At click 2 the
pallet fork comes back alone and stops it, and at clicks 3 to 5 a hand rocks the
fork, a tooth at each rock
([The fork, rocked by hand](#the-fork-rocked-by-hand)). At click 6 the balance
comes back at rest, and at click 7 it swings, with "tick" and "tock"
([Tick and tock](#tick-and-tock)). Its last click puts a hand on the escape
wheel, with its ghost
([The hand on the escape wheel](#the-hand-on-the-escape-wheel)). Entering it,
the camera zooms out with only the Balance Wheel slide's picture on the screen:
the pieces that both slides show. Then the roller, the impulse jewel, the pallet
fork and the escape wheel fade in. Going back, they fade out, and then the
camera zooms in.

- **The view fits the pieces.** The balance nearly fills the height under the
  subtitle, against the left edge. The callouts use the room on the right and in
  the gaps. If the pieces change, the view follows them, and so do the leaders;
  the labels do not: check them.
- **The escape wheel's arbor stands on the wheel.** Each wheel's arbor runs up
  from the top of its wheel, through its pinion, to `ARBOR_CAP` above the
  pinion. With the pinion left out, the arbor still touches the wheel.
- **No flash yet.**

### The callouts

Three callouts appear: "Wheel driven by hidden mechanism" at click 1, "Pallet
blocks wheel" at click 2 and "Jewel strikes pallet" at click 6. At click 8 they
fade out, for the hand on the escape wheel and its key
([The hand on the escape wheel](#the-hand-on-the-escape-wheel)). Each is a
`components/WatchCallout.vue` in `slides.md`: a label in ink, 28 px, weight 600,
and a leader. Both callouts and map labels use `onLaidOut` in
`components/laid-out.ts` to measure after layout and font loading. The drive
arrow on the escape wheel is part of the watch's drawing
([The drive arrow](#the-drive-arrow)).

- **These are keyword callouts** (`keyword`): each leader points at what one
  word names ("Pallet"), not at the whole label ("Pallet blocks wheel"). So the
  word and its leader are in the second, 4 px, and the rest of the label is ink
  ([`illustrations.md`](../../docs/illustrations.md), "Leaders"). The leaders
  pass the back-row gate
  ([measurements.md](measurements.md#escapement-leaders-alone)). The Hairspring
  slide's leader is a reference mark's: muted, as the dashed rest shape is.
- **The newest callout is the focus; the ones before it dim**
  ([slide-patterns.md](slide-patterns.md#text-dims): less than the "Before
  clocks" cards, so that a dimmed callout stays easy to read). From click 2 the
  wheel's callout, with its leader, dims, and the pallet's is the focus while
  the fork rocks; at click 6 the pallet's dims too. At click 7 the balance
  swings again, the jewel's leader fades out, and the other two come back in
  `--text-fade`. Each dim waits for the callout that takes the focus
  (`--watch-fade` at click 2, `--watch-rest-delay` at click 6), so the focus
  never moves to empty space. A class on a wrapper names the focus at each click
  (`esc-focus-pallet`, `esc-focus-jewel`); the CSS is in the slide. The dim is
  on the callout's parts, not its root, which carries the `v-click` classes.
- **The slide places each label; the watch places each leader's end.**
  `escapementMarks` in `watch/callouts.ts` computes the ends from the design and
  the slide's view and tilt, with the renderer's own camera (`viewProjection`).
  If the design or the view changes, the leaders follow. The labels do not:
  check them after such a change.
- **A leader starts at its word.** The slide marks the word with
  `<span class="callout-word">`. The component measures where the browser puts
  it, and the leader leaves the word's box on the side that faces its end.
- **The first leader bends** (`bent`): "Wheel" has the label's second line under
  it, which a straight leader to the wheel crossed. A bent leader leaves the
  word level, on the side that faces its end, and turns after `ELBOW_RUN`, as
  the Hairspring slide's leader does.
- **Not an oversight: the leaders do not follow the moving parts.** They end at
  fixed poses. The jewel's leader ends inside the jewel with the balance at
  rest, in the fork's mouth, where the jewel strikes. It ends at the D's deepest
  point: the centre of the largest circle inside it. A leader that followed the
  jewel would sweep across the balance.
- **The balance rests for the jewel's callout** (`watchAtRest: true` at click 6,
  `false` at click 7). A swinging jewel is at its leader's end for only about
  0.2 s of each swing. The callout appears only when the balance is at rest (the
  class `after-balance-rest`), so its leader never points at an empty notch. At
  click 6 the balance fades in as its jewel turns the fork to its rest pose, so
  this is `ROCK_SECONDS` after the click; going back from click 7, the settle
  waits for the end of a swing, 0.8 to 1.8 s. At click 7 the balance swings
  again, and the viewer knows which part to follow. The leader fades out
  (`showLeader`), because the jewel leaves its end; the label stays. Going back
  to click 6, the leader comes back when the balance is at rest again.
- **Each leader ends where only one part can be meant**
  ([`illustrations.md`](../../docs/illustrations.md), "Leaders"). The wheel's
  and the pallet's leaders end on the paper, `LEADER_GAP` px outside their parts
  (`watch/callouts.ts`; the callout's `stop` and `clear`). Each aims at a point
  of its part and stops short of the first outline that it meets: the escape
  wheel's tip circle, or the fork at either bank. The jewel's leader ends inside
  the jewel: outside it are only the fork and the roller.
- **The pallet's leader aims at a point of the fork's lower arm** that the
  design gives (`pallet_aim` in `art/watch_design.py`, `fork.aim` in
  `design.json`): above the middle of the arm's bottom edge, which runs from the
  arm's outer corner to its cup's far corner. The aim is halfway between where
  the fork's swing puts that point at its two banks. `palletAim` in
  `watch/callouts.ts` throws unless it is 1 px or more inside the arm at both
  banks, so the leader comes up to the bottom of the arm, not to a stone or the
  pivot. Not an oversight: the aim is written by the shape's author, not found
  from the outline's corners, which broke when the outline changed.

### Tick and tock

From click 7 (`watchTickTock: true`), each time a tooth of the escape wheel
lands on a pallet stone, a word appears beside the stone: "tick" at the upper
stone, "tock" at the lower one. This drop makes the sound of a real watch, not
the jewel's strike on the fork. It appears at once, and fades out as it drifts
away from the escape wheel: the sound goes out from the tooth.
`components/TickTock.vue` holds the type, the times and the distances. In an
article's figure that a reader turns, a word comes out where the turned watch
shows its stone (`stoneStrikes` with the figure's orbit).

- **Not an oversight: the words cut in.** All other text fades in
  ([slide-patterns.md](slide-patterns.md#text-fades)). These are a sound.
- **A strike is when a tooth lands on a stone**, after its drop (`Tick.strike`
  in `watch/escapement.ts`; `strikesBetween` in `watch/model.ts`). There is one
  a second, so each word is gone before the next appears.
- **A strike is where the tooth's locking corner touches the stone** that the
  window swung in (`toothDrops` in `watch/callouts.ts`), on the wheel's top
  (`stoneStrikes`). If the design or the view changes, the strikes follow.
  `watch/callouts.test.ts` checks that the tooth touches the stone.
- **The words follow the model's clock, not a timer.** At each animation frame,
  the component asks the model for the strikes since the last frame
  (`WatchModel.strikes`), with the moment of each. A timer would drift from the
  wheel. A strike whose word would have faded already makes no word. A hidden
  tab runs no frames, so its first frame back gets every strike since the tab
  was hidden: without this rule, thousands of words came at once, and the tab
  hung.
- **They drift straight out from the escape wheel's arbor**, through the strike:
  NW and SW on the Escapement slide. So the lower word moves away from the
  pallet's leader, which ends just right of where it appears. Each word starts
  far enough from its strike to clear that leader, and ends below the jewel's
  label. Check both if the view, the labels or the distances change.
- **They live in the watch's layer**, because they need the model's clock. A
  word that has started ends its fade after a click back or a change of slide:
  the sound has been made. No new word starts then.
- **They are lowercase, bold, with no quotes**: a sound, not a label or a
  quotation. Ink, with an outline in the paper's colour, so they read over the
  drawing.
- **`slideState`** reports whether the words show (`tick-tock`, settled: `true`
  or `false`). A word's opacity is the phase of the mechanism, so it is not
  continuous.
- **A printed page shows no words**: a still has no strikes.

### The escape wheel spins alone

At click 1 the force's callout appears, and the pallet fork and the balance fade
out. Then the drive arrow fades in, and the escape wheel spins on its own: the
force turns it, and nothing holds it back. At click 2 the pallet fork fades back
in alone, and stops the wheel; the balance comes back at click 6
([The fork, rocked by hand](#the-fork-rocked-by-hand)). At click 1 the slide
shows only the escape wheel and its arbor (`artClicks`): a spinning wheel would
pass through the pallet. The camera frames all the slide's pieces at every click
(`artView`), so it does not move
([What the camera frames](#what-the-camera-frames-and-what-shows)). How the spin
starts and stops is in [The free spin](#the-free-spin).

- **One thing at a time.** At click 2 the fork fades in first; the pallet's
  callout fades in only when it is all there, so that its leader never points at
  empty space. The callout has the class `after-watch-fade` (`style.css`, and
  [slide-patterns.md](slide-patterns.md#text-fades)).

### The fork, rocked by hand

At clicks 2 to 5 a hand holds the pallet fork, with the balance away
(`watchRocks`: the rocks so far on the slide). At click 2 the fork fades in and
stands at a bank, with a tooth on a stone. At each of clicks 3 to 5 it rocks to
its other bank, and the escape wheel moves on one beat: a tooth escapes. The
speaker's click plays the balance, and the balance's return at click 6 answers
what rocks the fork in a watch. The options are in
[`2026-11-30-hand-rocked-fork`](../tasks/2026-11-30-hand-rocked-fork/PLAN.md).

| Click | What shows                                                                                                    |
| ----- | ------------------------------------------------------------------------------------------------------------- |
| 2     | the fork fades in alone, and stands; the wheel's spin stops at its stone                                      |
| 3–5   | the fork rocks to its other bank in `ROCK_SECONDS`, and the wheel moves on one beat                           |
| 6     | the balance fades in and swings to its centre, its jewel turning the fork to its rest pose, in `ROCK_SECONDS` |

- **The hand moves the mechanism's time, not the fork** (`BalanceClock` in
  `watch/model.ts`, "BY HAND"). Held, the time stands between two tick windows.
  A rock moves it through the next window, eased: the fork and the train move as
  the running watch moves them, from one clock, so the teeth meet the stones as
  they do when the balance drives them, and the free spin's stop needs no
  change. The time between two windows moves nothing that shows while the
  balance is away, so a rock starts at the next window's start.
- **Each move by hand takes `ROCK_SECONDS`, 0.6 s:** a rock, and a turn to or
  from the rest pose. At the mechanism's own speed a window takes about 0.12 s:
  a snap, too fast for the audience to follow.
- **The rest pose is the running watch's, as the balance passes its centre**:
  the middle of a tick window in time, not the fork's centre line. There the
  fork is now about 1.5° from its centre line, so the jewel is in the notch, and
  the rest matches the swing that starts at click 7. One time for every move
  keeps one constant.
- **From a swing, the fork stands at once** if it is between two windows, or at
  the end of the window that runs. So at click 2 the fork fades in still,
  wherever the hidden balance was.
- **The balance is away, where the running watch has it.** While the hand holds
  the fork, the balance's angle is the running watch's at the mechanism's time.
  So at click 6 it fades in as it swings to its centre, its jewel pushing the
  fork to rest, and fades out the same way, with no jump; its jewel never shows
  inside the fork. Not an oversight: with the balance at 0 while the fork
  turned, the jewel showed inside the fork as it faded. In a rock from one held
  click to the next (clicks 3 to 5), the balance does not show: its angle
  stands, and moves on when the rock ends. Else the hairspring is drawn again at
  each frame for nothing, up to 6 ms a frame on a slow phone.
  `watch/deck.test.ts` fails if a held click shows a part that turns with the
  balance: it would stand still mid-swing. `watchRocks` does not go with the
  balance's own ways to move the train: `watchAtRest: true`, `watchSpin`,
  `watchMainspring`, `watchLapse` or `watchUnwind`.
- **A step back rocks the fork forward.** The model rocks once at any change of
  `watchRocks`: the mechanism's time only goes forward, and the escape wheel
  cannot turn back a tooth (only by the recoil, in an unlock). From rest (click
  6 back to 5), the time moves on to the end of its window while the balance
  fades out. So after a step, which bank the fork is at is the phase of a
  physical process, as the balance's swing is
  ([`navigation.md`](../../docs/navigation.md)). A jump puts it at an extreme of
  the swing, `watchRocks` half periods: the bank alternates with the click, and
  a still shows the same.
- **A rock is a change, as a fade is**: the model's `endAt` and `moving` hold
  it. So a press during a rock is a jump
  ([`navigation.md`](../../docs/navigation.md), "A press during a move"), and a
  paused figure runs to its end.
- **The article's figure of click 2 has a button that rocks the fork**
  (`action: rock`; [article.md](article.md)), in place of a figure for each
  rock.
- **"Tick" and "tock" wait for the balance's swing** at click 7. A tooth that
  lands on a stone after a rock makes the same sound, but the words would take
  the focus from the rock.

### The hand on the escape wheel

At click 8 a hand on the escape wheel's arbor fades in (`escape hand`), with its
ghost under it (`escape ghost`, `watchEscapeHand: true`). Both point at 12
o'clock when they show, as a second hand at the start of a minute. The hand
steps 12° at each tick, so it turns once in 30 s: twice as fast as a second hand
must. The ghost turns at half its speed: 6° a tick, where a second hand would
be. So the hand gets twice as far as the ghost from the first tick, and the
audience does not have to count ticks or wait for a whole turn. The ghost's half
speed is the Gears slide's gear ratio, 2 to 1. The options are in
[`2026-11-27-escape-hand`](../tasks/2026-11-27-escape-hand/PLAN.md).

| Click | What shows                                                                                                                                                                                  |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 8     | the three callouts fade out; the hand on the escape arbor, and its ghost under it, both at 12 o'clock; the hand turns with the wheel, and the ghost at half its speed; then the ghost's key |

- **The hand is the seconds hand's shape, two thirds as long** (`ESCAPE_HAND` in
  `watch/generate.ts`): it reaches past the escape wheel's teeth, so its tip
  shows on the paper. The real seconds hand would dwarf the escapement. The hand
  passes over the pallet fork for part of its turn. Not an oversight: the hand
  is above the fork, as a hand is above the movement.
- **It sits on the arbor's top**, as thick as the seconds hand, with its hub. At
  tilt 20 the arbor shows as a post under it, as on the Gears slide.
- **The ghost is the hand's outline, dashed, in muted, with no fill and no
  tail**: a reference mark, as the rest shapes of the Hairspring and Mainspring
  slides are. Its dashes are the rest shapes' at this view (`GHOST_DASH`;
  `watch/escape-hand.test.ts` checks them on the slide), 3 px wide. Both edges
  are dashed. The tail is left out: after the hands part, it would be one or two
  dashes.
- **The ghost is under the hand**, `GHOST_DEPTH` below the hand's bottom. So the
  hand hides it where they overlap, at the pivot always, and the whole ghost
  before the first tick. A still shows them `STILL_GHOST_BEATS` after 12
  (`watch/stills.ts`), so that a printed page shows the two hands apart.
- **The ghost leaves the hand at the first tick, also while it fades in.** Not
  an oversight: it was built first to wait under the hand until it had faded in,
  so that its first step would show at full strength. But a tick in the fade
  then carried the ghost with the hand, and it did not show where a second hand
  would be.
- **The ghost turns in the hand's direction, which is not a second hand's.** The
  escape wheel turns the other way from the fourth wheel, which carries the
  seconds hand. The talk does not mention it.
- **The hand and the ghost have their own groups, not the escape wheel's**, so
  that they can start at 12 wherever the wheel's teeth are. The model keeps
  where the train was when they showed, at the next whole beat, so that they
  rest at 12 (`WatchModel.escapeHand`). The hand's group turns with the escape
  wheel's beats since then, and the ghost's at half of them (`escapeHandBeats`
  in `watch/model.ts`). On a step back, they turn on at their own pace while
  they fade out: the train only goes forward. A step forward again starts both
  at 12.
- **The key names the ghost by its look, not with a leader**
  (`components/GhostKey.vue`): a small copy of the ghost, upright, dashed in
  muted as the ghost is, beside a label in a callout's type. A leader to the
  ghost would point at it only part of the time, as it turns; one to the hub
  would point at both hands. The copy's outline is the ghost's
  (`escapeGhostOutline` in `watch/generate.ts`), about three lines of the label
  tall, with the rest shapes' dashes in slide px (`REST_DASH`).
- **The three callouts fade out at click 8**: the topic is now the hands, and
  the key takes the wheel's callout's place. The key waits for the watch's fade
  (`after-watch-fade`), so it never names a ghost that is not there yet, and it
  comes after the callouts' fade.
- **The key is in the upper right, off the hand's circle.** At 3 o'clock the
  hand's tip reaches the wheel's callout's left edge, so a key level with the
  arbor would be under the hand once a turn. The slide gives the key's place; if
  you move the key or the view, check it against the hand's circle.
- **"A minute" is the slide's one accent at click 8** (`turn-time`,
  [slide-patterns.md](slide-patterns.md#a-full-turns-time)); the keyword
  callouts that were in the second have gone. The label's words are the user's
  to write.

## The Gears slide

The pair meshes without overlap throughout its motion ([The teeth](#the-teeth)).

The Gears slide shows the fourth wheel (its wheel, hub and arbor) and the escape
wheel's pinion with its arbor: 16 teeth drive 8 leaves. It leaves out the fourth
wheel's own pinion (which the third wheel drives), and the seconds hand (on the
fourth wheel's arbor) until its last click. It has no code: its frontmatter
names the pieces, the tilt (20), `artMoveWith: none` and the spin.

| Click | What shows                                                                                                     | The gears    |
| ----- | -------------------------------------------------------------------------------------------------------------- | ------------ |
| 0     | the two gears                                                                                                  | turn freely  |
| 1     | and the span, in the flash's colours: four teeth and the leaves they drive, which flash, and then show at once | turn freely  |
| 2–4   | and the text, one line a click: two callouts, then the rule                                                    | turn freely  |
| 5     | the gears and the rest of the Escapement slide's mechanism; the span and the callouts go, and the rule stays   | tick with it |
| 6     | and the seconds hand, and then its text                                                                        | tick with it |

- **The step from the Escapement slide, and back, jumps the camera.** The
  audience has not seen these gears, so their place in the watch does not
  matter. With `artMoveWith: none`, nothing is on the screen while the camera
  moves, so it jumps: the Escapement slide's picture fades out, and the gears
  fade in ([The one rule](#the-one-rule)). The escape arbor is on both slides,
  so without the key it would stay on the screen alone while the camera moves.
  The new slide's text waits for the old picture to go.
- **The view fits the pair.** The pinion is above the fourth wheel in the
  movement's layout, and a view does not turn, so the pair is tall: its height
  sets the zoom. It is narrower than 60% of the slide, and its right edge is set
  (`artRight`, [Fitted views](#fitted-views)): the fourth wheel's teeth reach to
  70 px left of the text. The value is the text's left (`.gears-sentence`, in
  `slides.md`), less the gap and half the teeth's 2.5 px outline. If you move
  one, move the other.
- **The gears turn freely, from the start** (`watchSpin` on the slide;
  [The free spin](#the-free-spin)). Nothing holds them back, so they turn
  smoothly, not a tick at a time. Its value is the speed, in degrees a second of
  the escape wheel: the slide's comment says how many seconds a turn of the
  pinion and of the fourth wheel take. The pinion turns twice for each turn of
  the fourth wheel. From the Escapement slide, the spin starts when the old
  picture has faded out, so the gears start to turn as they fade in.
- The tilt shows the arbors as posts.
- **At clicks 1 to 4, the span shows: the same four teeth on each gear, in the
  flash's colours.** The gears turn on, at the same speed. The teeth have the
  same pitch, so the four teeth are the same length of rim on each gear: half
  the pinion, but a quarter of the wheel. The span's teeth drive its leaves
  (`meshedSpan`), so once in each turn of the wheel, colour meshes with colour
  for a quarter of that turn. Between, the pinion's coloured half meets plain
  teeth. Where the spans are in the mesh when the click comes depends on the
  train's position, so the first pass can take up to one turn of the wheel.
  - **At click 1, the span comes in with a flash, not a fade.** The slide shows
    the span from the start in the gear's own inks (`… span plain`), so it
    cannot be seen. At click 1 it flashes (`artFlash`): it is on the screen, so
    the flash plays first. When the flash ends, the plain span goes and the span
    shows, both at once (`artCut`). Not an oversight: a flash of the span would
    not change its colours.
  - **The span is in the flash's colours** (`fourth wheel span`,
    `escape pinion span`): faces in the second's wash, outline in the second.
    Measured, the wash is close to the gear's faces in every palette (at most 19
    ΔE), so the span shows mostly through its outline. Not an oversight: a span
    solid in the second stood out more, and the user chose the light one (the
    [`gears-slide`](../tasks/2026-10-07-gears-slide/README.md) task).
  - **A span is the whole tooth**: top, bottom and sides, as high as its gear
    and at the same place as its faces, in its group, hidden where the gear is.
    It is an overlay (`Mesh.overlay`), so its faces show over the gear's.
  - **One colour, the second**: its art job is "look here". The span needs only
    to differ from the plain teeth, so it does not need a second colour. Not an
    oversight: two marks on each gear in two colours were measured, and were
    weaker in one dark palette. See the task.
  - **No keyword callout on the gears while the span shows**: its word and
    leader are in the second too, and would merge with the span.
- **The text reads the span** (in `slides.md`, on the right of the gears), one
  line a click (clicks 2 to 4): "Half of the small gear", "A quarter of the big
  gear", "Twice the circumference, half the speed. Exactly." The same length of
  rim is half of one gear and a quarter of the other, so the big gear has twice
  the circumference; the rule follows. "Twice … half" says the direction of the
  ratio (the speeds go as the sizes, upside down), and "exactly" holds because
  teeth cannot slip. The words say "small gear" and "big gear", not "pinion" and
  "wheel": the audience does not know those words. The text is in the ink, not
  the second: the second marks the span.
- **The first two lines are callouts** (`WatchCallout.vue`), in the callout
  type, next to their gears, with an ink leader each: to the small gear, then to
  the big one. They are not in the text's column, so they read as labels on the
  picture, as on the Escapement slide. They go with the span at click 5: they
  name its teeth. Not keyword callouts: each leader points at the gear that the
  whole label names, so the whole label is the callout word, and a leader in the
  second would merge with the span. The leaders aim at the arbors and end
  `LEADER_GAP` px outside the tip circles, which do not move as the gears turn
  (`gearsMarks` in `watch/callouts.ts`). Each leader starts just left of its
  label (`fromEnd`): followed back, it runs into the "H" or the "A". The big
  gear is well below its label, so its leader is steep; from the label's centre,
  it would leave from under the words.
- **Not an oversight: no flash at clicks 2 and 3.** A flash after each line had
  faded in (the
  [`gears-text-flash`](../tasks/2026-10-09-gears-text-flash/PLAN.md) task)
  competed with the reading: the eye is on the new words just as the teeth
  flash. The leader joins the words to the gear as they are read, and the span,
  already in the second, shows the teeth.
- **At click 5, the rest of the Escapement slide's mechanism fades in**
  (`artClicks`): everything that the talk has explained so far, with the
  [drive arrow](#the-drive-arrow) on the fourth wheel. The camera frames the
  gears at every click (`artView`), so it does not move: the escape wheel and
  the fork's right end show, and the rest is off the slide on the left. The span
  and the callouts go, and the rule stays. The pallet is back, so the spin ends
  at the same click (`watchSpin: false`): the gears stop at the next tooth, and
  then tick with the escape wheel.
- **At click 6, the seconds hand fades in**, on the fourth wheel's arbor. The
  fourth wheel turns once a minute as the mechanism ticks, so the hand keeps
  real time. Then its text fades in, under the rule: "Turns once a minute", "The
  second hand!", with the turn's time in the accent
  ([A full turn's time](slide-patterns.md#a-full-turns-time)). So all the
  slide's text shows at the end. Each line is one line, to fit above the slide's
  bottom edge. It waits for the hand (`after-watch-fade`). The words say "second
  hand", the everyday word, not the watchmaker's "seconds hand". The text does
  not say that the hand is the first part of the watch that we read: the hand
  shows it.
- **The rule and the second hand's text have an outline in the paper's colour**,
  as on the Gear Train slide: at click 6 the seconds hand turns under them.
- **Not an oversight: the camera does not zoom out for the hand at click 6.** In
  the gears' view the hand's tip goes off the slide's bottom for about a quarter
  of each minute, and under the text for about a sixth. A view that also fits
  the hand (3.51 times, not 4.31) keeps it all on the slide, but the user kept
  the gears' zoom (the
  [`hand-periods`](../tasks/2026-10-13-hand-periods/PLAN.md) task).
- **When a click adds text (clicks 2, 3, 4 and 6), the text before it dims**
  ([slide-patterns.md](slide-patterns.md#text-dims)), as on the Escapement
  slide: the newest line is the one to read. At click 6 the dim waits for the
  hand, as the new text does.

## The Gear Train slide

The Gear Train slide follows the Gears slide. It shows how the train slows the
turn from once a minute (the fourth wheel, with the seconds hand) to once an
hour (the centre wheel, with the minute hand). First it shows the obvious
answer: one wheel that is 60 times slower in one step, and larger than the
watch. Then the two steps: the third wheel's 30 teeth drive the fourth wheel's 4
leaves, and the centre wheel's 32 teeth drive the third wheel's 4 leaves: $7.5
\times 8 = 60$.

| Click | What shows                                                                                                                                                                                              |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0     | the Gears slide's last picture: the mechanism and the seconds hand, with the drive arrow on the fourth wheel                                                                                            |
| 1     | and the fourth pinion and the one-step wheel, which fade in; then the case, which fades in; then the wheel and the pinion flash. The drive arrow goes after the camera moves, before the wheel fades in |
| 2     | the mechanism and the seconds hand, and the fourth pinion, the third wheel and its arbor, which fade in and flash, with the drive arrow on the third wheel                                              |
| 3     | and the third pinion, the centre wheel and its arbor, which fade in and flash; the drive arrow moves to the centre wheel                                                                                |
| 4     | and the minute hand with the centre pivot, the chapter ring, the case band, lugs, crown and strap                                                                                                       |
| 5     | the same pieces; only the centre wheel, its arbor, pivot and drive arrow stay undimmed. The text changes to "Wheel driven by hidden mechanism"                                                          |

- **The one-step wheel** (`oneStepWheel` in `watch/generate.ts`) drives the
  fourth pinion as the third wheel does, at the third wheel's height, with teeth
  of the same size. So it has $4 \times 60 = 240$ teeth, and it is 704 units
  across: 1.4 times as wide as the case. `watch/teeth.test.ts` checks that it
  meshes. It turns with the train, once an hour. `all` leaves it out.
- **Where its arbor goes: the rule.** The arbor can be anywhere on the circle
  where the wheel meshes with the fourth pinion. Choose a place where:
  - the arbor shows on the slide, even if only just;
  - the spokes show, so the audience can judge the wheel's size from them;
  - of those places, the wheel keeps as far as it can to the left, the picture's
    side of the slide: the text goes on the right.

  Now the arbor is on the line from the escape arbor through the fourth arbor:
  it is just above the slide's bottom edge, and the spokes cross the lower right
  of the case. Not an oversight: a place to the right shows more of the wheel,
  but the wheel then fills the text's side.

- **At click 1 the view untilts and fits the case band**
  (`artView: [case band]`, `artTilt: 0`), so the case fills the picture band
  ([Fitted views](#fitted-views)), and the case shows how large the wheel is.
  The fit leaves out the lugs. `artRight` stays, so the case's right edge is
  where the train's was.
- **The wheel fades in before the case** (`artLater`: the case's pieces), so the
  audience sees the gear first, and then how large it is. Then the wheel and the
  pinion flash.
- **The case is drawn over the wheel.** The case band, the lugs and the chapter
  ring reach above the train, and so does the crown. The strap is at the case's
  mid-height, below the train, so click 1 shows the raised strap: the same
  strap, just under the chapter ring's top (`raised strap`, which `all` leaves
  out). At tilt 0 the two straps look the same.
- **The one-step wheel is above the fourth wheel**, as the third wheel is: its
  paper disc hides the fourth wheel under its openings
  ([Paper discs](#paper-discs)). The disc ends at the case's inside.
- **The view frames the train from the escape wheel to the centre wheel**
  (`artView`) at clicks 0 and 2 to 5, with the same criteria as the Gears slide:
  the train is tall, so its height sets the zoom, and its right edge is set
  (`artRight`). At click 0 the third and centre wheels do not show yet: the view
  makes room for them. The step from the Gears slide keeps every piece on the
  screen while the camera zooms out ([The one rule](#the-one-rule)). Part of the
  balance is off the slide on the left.
- **Each of the two steps flashes what it adds** (`artFlash` in a click block):
  the wheel, its arbor, and the pinion that it drives. The flash plays when they
  have faded in.
- **Click 4 does not show the hour hand, the barrel or the mainspring.** At this
  zoom the chapter ring, its marks and the case band are arcs across the top and
  the right of the slide, through the title, and the crown is at the right edge.
  The strap and the lugs are off the slide. The hands show 3:44
  (`design.hands`), so most of the minute hand is off the slide on the left.
- **Click 0's text states the goal**: "Minute hand 60 times slower", on the
  right, where the Gears slide's text is. It comes with the slide, so at click 1
  the audience knows why the camera moves.
- **The slide is a puzzle, and "The minute hand!" is "it works!"** Click 0 sets
  the puzzle: make a minute hand. Click 1's guess fails. Clicks 2 and 3 try
  another, and the audience waits to see if a new problem ruins it. Click 4 says
  that none does. Not an oversight: the hand's name is at both ends. Without it
  at click 0, click 4 answers nothing.
- **The text says "times slower", not a ratio** ("60:1"): a ratio does not say
  which part is the slower one. The Hour Hand slide does the same.
- **The later texts read each click's picture**, below click 0's text: "Two
  stages:" and "7½ times slower" at click 2. "Two stages" is the slide's main
  point: it is the answer to click 1's wheel, which is too large. At click 3 "×
  8 = 60" replaces "times slower" (`gt-swap` in the slide), and "7½" does not
  move. The numbers are those of the wheels that the click adds, and "60" is
  click 0's. At click 4, "Makes a full turn once an hour" and "The minute hand!"
  come below the stages, as the Gears slide says it of the second hand. Each of
  these texts comes after all the motion of its click, flash included
  (`after-watch`, [slide-patterns.md](slide-patterns.md#text-fades)).
- **Old text stays, dimmed** ([slide-patterns.md](slide-patterns.md#text-dims)),
  as the Escapement slide's earlier callouts are: click 0's text from click 2,
  and the stages at click 4. It is a recap for anyone who looked away, while the
  new text stays the focus. It dims when the new text fades in. The seven lines
  end just inside the picture band's bottom, so there is no room for another
  line. Dimmed halfway to the paper, the text is about 3:1 against its outline,
  at the contrast floor ([legibility.md](../../docs/legibility.md)).
- **At click 5 the right-side text fades out.** The rest of the watch dims with
  `artDim`. Only the centre wheel, its arbor, pivot and drive arrow stay
  undimmed. "Wheel driven by hidden mechanism" then fades in. Its keyword leader
  points to the centre wheel and stops outside its tip circle (`gearTrainMarks`
  in `watch/callouts.ts`). The label sits near the centre wheel, below the
  fourth wheel. Its leader crosses only the third wheel. The callout waits for
  both the text fade and the watch dim to end. The camera stays in the train
  view.
- **The title, the subtitle and the text have an outline in the paper's
  colour**, as the Escapement slide's "tick" and "tock" have, so they read over
  the ring and the one-step wheel.

## The drive arrow

A muted arrow on a wheel of the train says that something the audience cannot
see yet pushes the wheel. It moves up the train as the slides show more of the
train:

| Slide, click       | The arrow is on  |
| ------------------ | ---------------- |
| Escapement, 1 on   | the escape wheel |
| Gears, 6 and 7     | the fourth wheel |
| Gear Train, 0      | the fourth wheel |
| Gear Train, 1      | none             |
| Gear Train, 2      | the third wheel  |
| Gear Train, 3 to 5 | the centre wheel |

The Mainspring slide shows what pushes the centre wheel, so it has no arrow: at
its click 4 the barrel and the centre pinion flash, where the last arrow
pointed.

- **Each wheel has its own arrow piece**, `escape wheel drive` and so on
  (`driveArrowShape` and `driveArrowMeshes` in `watch/generate.ts`). A slide
  names the one that it shows, and `all` leaves them out. The arrow is part of
  the watch's drawing, so it fades and moves by [the one rule](#the-one-rule),
  and it stays on its wheel while the camera moves. It does not turn with the
  wheel.
- **Where it is:** an arc on the wheel's face, centred on the line to the wheel
  that drives it, that points the way the wheel turns. Its radius is a fraction
  of the wheel's root radius (`DRIVE_ARROW`).
- **Not an oversight: the arrow is not at the pinion's radius**, where the push
  enters. On the train's wheels the pinion is a quarter of the radius or less,
  and an arrow that close to the arbor looks as if the push had no leverage. On
  the escape wheel, the pinion and the arrow are at the same radius.
- **How it looks:** muted, the art's colour for what acts on the subject. Its
  line is 4 px at every zoom, as every line is. The head is filled, and its size
  is a fraction of the arc's radius, so the arrow is the same shape on every
  wheel. The line ends at the middle of the head, so its round end does not show
  past the tip.
- **How high it is:** twice the renderer's hidden-line tolerance above the
  wheel's face (`DRIVE_ARROW.rise`). Lower than the tolerance, the wheel's spoke
  and rim lines show through the head.
- **Not on the one-step wheel.** At the Gear Train slide's click 1, the fourth
  wheel's arrow stays while the camera untilts and zooms out (`artGoLater`).
  Then it goes, before the one-step wheel fades in.
- **When it moves to a new wheel**, the old arrow fades out first. The new arrow
  fades in with its wheel, and then the wheel flashes.
- **On the Escapement slide**, the arrow fades in after the pallet and the
  balance fade out, as the wheel starts to spin. It is part of the drawing, so
  it does not dim with the wheel's callout.
- `watch/generate.test.ts` checks that each arrow is inside its wheel's root
  circle, faces the wheel that drives it, turns the way its wheel turns, and
  that its line ends at the middle of its head.

## The Mainspring slide

The Mainspring slide follows the Gear Train slide. It shows the source of power:
the mainspring. This spring stores energy when the key winds it. It powers the
watch as it unwinds and turns the barrel. Its frontmatter names the pieces at
each click, and the stage of the story (`watchMainspring`);
`watch/mainspring.ts` holds the story, and `watch/mainspring.test.ts` tests it.

On the step from Gear Train, the text and dimmed watch parts fade out first. The
centre wheel, arbor, pivot and muted drive arrow remain for one second. Then the
mechanism fades out. The arrow remains alone for one second, then fades out.
Only then does the camera change to the spring view and the next slide appear.
The slide declares these two groups with `artLinger`. Direct jumps and printed
pages show the spring immediately.

| Click | Stage      | What shows, and what happens                                                                                                                                                                                                                                                                                                                                                          |
| ----- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0     | `free`     | the mainspring and the barrel arbor, at rest, and "Not back-and-forth / One slow unwind"                                                                                                                                                                                                                                                                                              |
| 1     | `wound`    | the stud and the dashed rest shape fade in, and the stud flashes; then the key fades in, turns the arbor a third of a turn three times, with a pause after each, and fades out. The spring winds; "Winding causes tension" fades in, and the text before it dims                                                                                                                      |
| 2     | `released` | the stud flashes and is gone at once (`artCut`); the spring uncoils at once, its inner end still on the arbor, until it lies on its rest shape again                                                                                                                                                                                                                                  |
| 3     | `barrel`   | the rest shape fades out; "Unwinding drives barrel" fades in, and the text before it dims; the camera zooms out until the movement, from the barrel to the balance, fills the slide band; the barrel and the rest of the watch, but the hour hand, fade in, still; the barrel and the centre pinion flash. The key winds the spring, and the watch starts when the key starts to turn |
| 4     | `run down` | "6 hours in 6 seconds" fades in, and the text before it dims; a time-lapse, until the barrel has turned once and the spring is let down. Then the watch stops                                                                                                                                                                                                                         |

- **The view fits the mainspring and its arbor** (`artView`) at clicks 0 to 2,
  so their height fills the picture band ([Fitted views](#fitted-views)), as the
  Gears slide's gears do. Its tilt is 20, so the spring shows as a ribbon and
  the key stands up. From the Gear Train slide, no piece is on both slides, so
  the old picture fades out, the camera jumps, and the spring fades in
  ([The one rule](#the-one-rule)).
- **From click 3, the view fits the movement, from the barrel to the balance, in
  the slide band**, behind the title. The pallet fork is not in that list: it is
  inside the others, and its extent is the whole circle about its pivot. The
  time-lapse keeps this view. Not an oversight: a view of the train alone, in
  the picture band, was smaller, and the user chose this one.
- **The stud goes at once at click 2**, after its flash, so the spring moves as
  soon as nothing holds it: a fade would leave a stud that holds nothing. Going
  back, it fades in after the spring has coiled again.
- **The spring keeps its length**, as the hairspring does (`springPoints` in
  `watch/model.ts`, `mainspringPoints`): wound, its coils draw in toward the
  arbor. One turn of wind is as much as its spread can take with the coils still
  apart, so the spring has five turns at rest (`MAINSPRING_TURNS`). Its inner
  end is on the arbor's wall, and its outer end on the barrel's inside wall,
  where the lid is cut away (`BARREL_WALL_INSET`). Its coils wind outward
  clockwise, so the key winds it anticlockwise, the way the barrel turns as it
  lets the spring down (`barrelSolids` checks the barrel's direction).
- **The spring is drawn in a group that does not turn** (`mainspring`), from the
  arbor's angle and the wind, at each frame. The arbor, its square and the key
  turn in their own group (`barrelArbor`). Except on the Whole Watch slide, the
  spring is at rest and the arbor still: in a running watch the arbor is held,
  and the barrel turns. On those other slides, its outer end does not follow the
  barrel's ticks: at the mechanism's speed the barrel turns 1° a minute.
- **The key is an antique clock key**: a pipe over the arbor's square, and an
  upright bow with two round lobes, each with a hole. It is muted, as what acts
  on the subject is. Its bow faces the viewer at the start of each turn. No
  slide names it (its piece, `winding key`, is not in `all`): the story shows
  it, at its own opacity (`WatchModel.extra`).
- **The stud and the rest shape are pieces** (`mainspring stud`,
  `mainspring rest`), so the stage shows them. The rest shape is dashed and
  muted, 4 px, with dashes of about 8 px and gaps of about 6 px at this view
  (`REST_DASH` sets them for the mainspring's view at tilt 0), as the Hairspring
  slide's is ([The diving board](#the-diving-board)). It lies just above the
  spring's top edge, the edge nearer the viewer.
- **A step forward plays the story after the stage's change; a step back cuts to
  the earlier click's pose.** Forward, the pieces fade first, and then the key
  turns (or the spring uncoils): the stage tells the model when its change ends
  (`after` in `webgl/stage.ts`). Back, the spring is at once as it was, and the
  pieces fade. Not an oversight: a key that unwinds the spring, or a spring that
  coils up again, runs time backward, which a step back should not do
  ([`navigation.md`](../../docs/navigation.md)).
- **The story says when the watch runs.** It runs from the key's first turn in
  the barrel to the end of the time-lapse, so the slide does not set
  `watchAtRest` (`watch/state.ts` refuses both).
- **The time-lapse is a physical process: it only goes forward.** It waits 0.5 s
  for its words, then moves the mechanism on by one turn of the barrel (21,600
  beats, a whole number of teeth) in 6 s, with short ramps at each end. The
  spring unwinds with the barrel. A step back cuts to the spring wound; during
  the time-lapse, the train stops at its next tooth, as the train only goes
  forward and must stay in step with the pallet.
- **The whole mechanism runs fast, in step.** The time-lapse's beats move the
  mechanism's time on (`mechanismAt` in `watch/model.ts`), so the balance, the
  fork and the train are always where one watch would have them. At full speed
  the balance swings 1,800 times a second, and the seconds hand turns once a
  frame at 60 frames a second. So each frame shows the mechanism at an instant
  in its shutter, the time since the last frame, spread evenly over successive
  frames (`shutterInstant`). What moves faster than a frame can show blurs. What
  moves slowly moves less than one frame's way out of line. Not an oversight: a
  frame at its own instant shows the balance at its slow pace and the seconds
  hand still, as a stroboscope does.
- **`watch/deck.test.ts` checks the holder**: the spring is wound only where the
  stud or the barrel shows.
- **The text says that this spring is not the hairspring.** The spring looks
  like the Hairspring slide's, so the title names it, and the first text says
  what makes it different: "Not back-and-forth / One slow unwind". Clicks 1, 3
  and 4 each add a paragraph, and no text leaves. When a paragraph shows, the
  paragraphs before it dim ([slide-patterns.md](slide-patterns.md#text-dims)),
  as on the Balance Wheel slide. The text is where the Gears and Gear Train
  slides' text is, in the same type. From click 3 the case runs behind it, so it
  is outlined in the paper's colour.
- **The subtitle, "One spring to power them all"**, is outlined in the paper's
  colour too: at click 3 the movement runs behind the title and the subtitle.

## The motion works

The motion works turn the hour hand 12 times slower than the minute hand, about
the same arbor (`MotionWorks` in `art/watch_design.py`):

- **The cannon pinion**, 4 leaves on the centre arbor, drives the **minute
  wheel**, 12 teeth: 1 to 3, as on an ETA 6497. Its teeth are the centre wheel's
  size, as the 8:1 stage's are.
- **The minute pinion**, 4 leaves on the minute wheel's arbor, drives the **hour
  wheel**, 16 teeth: 1 to 4. The hour wheel turns on the centre arbor, in a
  group of its own with the hand's step, and carries the hand on its pipe.
- **The two stages go out from the centre and come back to it**, so their centre
  distances are equal. The second stage's teeth are finer: their size follows
  from that distance. `validate_watch_design.py` checks the distances, the gap
  to the chapter ring, and that the ratio is whole. The hour hand's speed is the
  hour wheel's step: no other number holds the ratio.
- **The cannon pinion is fixed on the arbor.** A real one is a friction fit, so
  that the hands can be set. The talk does not set the hands.
- **They are on the dial side**: above all of the train that they overlap, and
  under the hands (`assignHeights`). The cannon pinion and the minute wheel are
  at one height, and the minute pinion and the hour wheel above them,
  `STACK_GAP` higher. So from above, the hour wheel covers the cannon pinion and
  the inside of the minute wheel.
- **Each has a paper disc**, which hides the train's wheels under its openings,
  as a train wheel's does ([Paper discs](#paper-discs)); the hour wheel's also
  hides the cannon pinion and the minute wheel. The disc ends half way across
  the rim, under it. Their rims are wider than the train's (`MOTION_DRAWINGS`):
  the clip discs that came before slid against them at a tilt, and the rim hid
  that. The paper discs do not slide; the rims are kept, so the slides do not
  change.
- **`all` leaves them out**, so the cover does not show them: they would crowd
  it. A slide names them to show them.
- **Not an oversight: they do not use the existing centre pinion.** It has 6
  leaves at the barrel's tooth size. Then the minute wheel is 18 teeth and the
  hour wheel 43 px across, and they cover about six times as much of the
  movement. Also the Hour Hand slide's one-step wheel would need 72 teeth, past
  the case. See the task.

## The Hour Hand slide

The Hour Hand slide follows the Mainspring slide. It shows why the hour hand
needs two stages: one wheel 12 times slower puts the hand off centre. The stages
go out from the centre and come back.

| Click | What shows                                                                                                                                                        |
| ----- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0     | the whole watch as the Mainspring slide leaves it, but the hour hand, in its view: the camera does not move                                                       |
| 1     | the cannon pinion and the one-step hour wheel fade in and flash; when the flash ends, the one-step hour hand fades in, on that wheel's arbor: off centre          |
| 2     | the one-step wheel, its hand and the cannon pinion go; the camera zooms in on the centre wheel; then all but the centre wheel, its arbor and the minute hand dims |
| 3     | and the cannon pinion and the minute wheel, which fade in and flash                                                                                               |
| 4     | and the minute pinion and the hour wheel, which fade in and flash                                                                                                 |
| 5     | the camera zooms back out to click 0's view, the dim ends, and the hour hand fades in; the stages' text dims                                                      |

The tilt is 20 at every click, so the stack of the motion works shows.

- **While the camera is in on the motion works, the rest of the watch is
  dimmed** (`artDim`, [Dimmed pieces](#dimmed-pieces)), the old centre pinion
  too. So the eye stays on the centre wheel, the minute hand and what comes in,
  and the centre arbor shows one pinion at full colour. The dim comes after the
  zoom in, and goes after the zoom out.
- **The one-step hand comes at the wheel's click, after its flash**
  (`artAfterFlash`): the audience first sees the wheel that is 12 times larger,
  and then that a hand on it is off centre, with no press between them. On a
  step back nothing flashes, so the two fade in together.
- **At click 5 the stages' text dims**, as the Gear Train slide's does, when the
  hour hand's text fades in.

- **The one-step hour wheel** (`oneStepHourWheel` in `watch/generate.ts`) meshes
  with the cannon pinion, at the minute wheel's height, with the minute wheel's
  teeth: $4 \times 12 = 48$ teeth, 1.5 times the centre wheel's size, as 12 is
  1.5 times 8. Its arbor is at 8 o'clock (`ONE_STEP_HOUR_ANGLE`): with the whole
  watch on the screen, it covers only the barrel there, and its hand's pivot is
  clear of the minute hand. Any place would be off centre. Its hand is the hour
  hand's shape, at its height. `all` leaves both out.
- **The barrel arbor ends level with the barrel's top, and its square is a flat
  outline on it** (a decal, `arborSquareMesh`). So the arbor stays at every
  click: the one-step hour wheel's paper disc, `STACK_GAP` above, covers it as
  the wheel fades in, as it covers the barrel. Not an oversight: an arbor or a
  square that rises through the wheel shows in its openings. The wheel cannot
  move clear of the arbor: every place where it covers only the barrel meets the
  arbor, and the places clear of it cover the balance, or put the hand through
  the chapter ring
  ([`2026-10-11-paper-discs`](../tasks/2026-10-11-paper-discs/PLAN.md)).
- **The one-step hand turns backwards.** A wheel turns the other way from the
  pinion that drives it. At the mechanism's speed an hour hand moves 0.5° a
  minute, so it does not show; click 1's text says it.
- **The view at clicks 0, 1 and 5 is the Mainspring slide's last view** (the
  movement, from the barrel to the balance, in the slide band), so the step from
  it does not move the camera. The movement runs behind the title and the text
  there; they have the paper's outline. Clicks 2 to 4 fit the centre wheel, in
  the picture band. The text is where the Gear Train slide's is. Click 0's text,
  "Hour hand 12 times slower", states the goal: it comes with the slide, because
  nothing moves or flashes at click 0. Each later text comes after the motion of
  its click (`after-watch`).
- **Not an oversight: click 0's and click 1's texts go at click 2**, though old
  text usually stays ([`../../AGENTS.md`](../../AGENTS.md), "Writing for the
  room and the web"). "Hour hand 12 times slower" and "Off-center, turning
  backwards" are about the one-step wheel, which goes at click 2. They do not
  agree with the two stages.

## The Whole Watch slide

The Whole Watch slide follows the Hour Hand slide. It is a tour of the train,
one touch at a time, from the motion works to the balance. Its only text is the
time scale and a caption for each stop. The next slide, the Meant Life or Death
section, goes back to the cover's picture. The watch fills the slide, so the
left 60% rule and the picture band do not apply. The options and the evidence
are in [`2026-10-12-victory-lap`](../tasks/2026-10-12-victory-lap/PLAN.md).

- **The mainspring starts wound** (`watchUnwind: true`). It unwinds with the
  barrel's actual travel, including during speed changes. Click 1 winds it
  instantly before the camera moves (`watchWind: true`). Thus a long pause at
  the opening stop cannot leave that stop with an empty spring. Later clicks
  keep its wind. At zero wind, the spring stays at rest while the mechanism
  keeps moving. Winding changes neither the train nor its speed. The arbor stays
  fixed between windings. A jump starts wound at its click; a step back to click
  1 winds it too. Printed pages show it wound at their posed barrel position.

- **Each click is a stop.** The stops: the hour wheel on the minute pinion; the
  barrel and its spring; the barrel on the centre pinion; the centre wheel on
  the third pinion; the third wheel on the fourth pinion; the fourth wheel on
  the escape pinion; the escape wheel on the pallet's stones; the impulse jewel
  in the fork; and the balance and its hairspring, as the Hairspring slide shows
  them, on the left.
- **Each stop has a caption**, for those who read more easily than they listen:
  one sentence or two, from the speaker notes, at the bottom between the left
  edge and the time scale. It shows at its stop only, because the next stop's
  picture no longer agrees with it. It fades in after the camera and the flash
  (`after-watch`; the slide has the class too, for the first caption). A part's
  name is in italics the first time that it is on the screen, as the article
  text's new terms are. The captions are an array of HTML in the slide's
  `<script setup>`; the slide's `<style>` places them. A figure in the article
  does not show them: the article text beside it says the same.
- **Each focus flashes after the camera finishes**, on a forward step only
  (`artFlashAfterMove: true` in `slides.md`). Each wheel flashes with the pinion
  it meets. The first stop also flashes the minute wheel with its pinion and the
  hour wheel. The barrel flashes with its mainspring and arbor, including the
  arbor's square. The escape wheel flashes with the whole pallet fork, whose
  stones are part of its piece. Its pinion and arbor do not flash at this stop.
  The impulse jewel flashes with the pallet fork. The solid fill of the jewel
  and of the stones (the `jewel` role) uses `second`, the flash's line colour,
  rather than `secondWash`. The last stop flashes the balance wheel, staff,
  hairspring, collet, stud, roller and impulse jewel. The flash timing is in
  `webgl/timeline.ts`.
- **A stop's view is made from its touch** (`wholeWatchViews` in
  `watch/whole-watch.ts`): the touch's place comes from the design, at the
  middle of the height of the wheel whose teeth make it, and it shows at the
  middle of the slide. So a stop follows its touch when the design changes. The
  zoom of each stop is in `watch/whole-watch.ts`; the tilt and the turn are in
  the frontmatter. The user chose them in the [explorer](#the-explorer).
- **The camera moves, zooms, tilts and turns at the same time**
  (`artMove: together`, `mixCamera` in `webgl/timeline.ts`), in 2.5 s. The scale
  changes by the same factor at each step, and the touch crosses the screen at
  an even speed.
- **From the centre wheel on, the camera looks from the side away from the next
  touch**, so that the next touch shows behind the current one. That is why the
  turn changes: the train goes toward 9 o'clock after the fourth wheel, and the
  camera goes to about 3 o'clock.
- **The barrel's touch is seen from low, at about 3:40** (turn 80, tilt 80):
  along its tangent, under the hour wheel and over the chapter ring.
- **Each stop runs the mechanism at its speed-up** (`watchLapse`): the slower of
  the two parts that touch turns once in 30 s, the escape wheel's own speed. So
  the motion works run at 1440×, the barrel at 720×, the centre wheel at 120×,
  the third wheel at 15×, the fourth wheel at 2×, and the escapement and the
  balance at 1×. At 15×, the train ticks 15 times a second, each tick shorter
  than a frame: it can look like a low frame rate, but it is what the escapement
  does. The user keeps it.
- **The whole mechanism runs at the speed-up, in step**, by the Mainspring
  slide's rule ([The Mainspring slide](#the-mainspring-slide)): the mechanism's
  time is ahead of the balance's clock by the time that the speed-up adds
  (`watch/lapse.ts`), and each frame shows it at an instant in its shutter. So
  at 120× and more, the balance and the fork blur, as on film. A change of
  speed-up eases while the camera moves. When the time-lapse has ended, its time
  ahead goes into the balance's clock (`advanceBy`), so a later slide can rest
  the balance. Only a free swing takes it: a rest asked for while the balance
  starts to swing again lets it swing freely, take the time ahead, and then rest
  (`WatchModel.settle`). Not an oversight: a balance at its own speed with the
  train ahead by whole periods (a stroboscope) showed the pallet flipping once a
  second while the train ran at 120×.
- **The time scale shows the speed-up** (`watchTimeScale: true`,
  `components/TimeScale.vue`), in the lower right corner, from the first click
  to the jewel's: the words "time scale" in muted, 17 px (the floor for muted
  text, [`theme.md`](../../docs/theme.md)), and under them the number and "×" in
  ink, 22 px. Both have the paper's outline. The number is the model's speed-up
  at each frame (`WatchModel.speedUp`), to the nearest whole number, so while
  the speed-up eases, the number goes through the speed-ups between: from 2× to
  1×, it changes where the speed-up crosses 1.5. Not an oversight: all other
  text fades, but a gauge does not, and the user chose it. The time scale fades
  out at the hairspring's click (`watchTimeScale: false`). It is in the watch's
  layer, as the words "tick" and "tock" are; a printed page shows the click's
  speed-up (`slide-bottom.vue`).
- **The hour hand goes at the centre wheel's stop, and the minute hand at the
  third wheel's** (`artHide`). From 120×, the hour hand moves so slowly that it
  can cover the touch for most of a stop (up to 25 s at 120×), and from 15× so
  can the minute hand. Each goes after the camera arrives (`artGoLater`), while
  the eye follows the move. The minute hand stays at the centre wheel's stop: it
  is that wheel's own hand, and at 120× it passes over the touch in under 2 s.
  The seconds hand stays: at the fourth wheel's stop it is the subject, and it
  passes over the touch in 3 s. Not an oversight: hands that fade only while
  they cover the touch, or that are transparent, were rejected. The audience has
  seen only solid hands, and a hand that fades with no cause draws the eye
  ([`2026-10-13-recap-hands`](../tasks/2026-10-13-recap-hands/PLAN.md)).
- **The Meant Life or Death section shows what the cover shows** (`art: all`,
  `artView: cover`). The step to it from the last click moves in order
  (`artMove: ordered`, the default): the reverse of the step from Mechanical
  Marvels to the Hairspring slide. The motion works fade out, the hands fade in
  (`artMoveAlso`), the camera tilts to 0, and then it zooms out. The section's
  title comes in after the move (`--watch-text-delay`). A step back reverses it.

## The Reading a Watch in the Dark, World War I slide

The first Radium Girls slide shows a watch at night: only its paint glows. The
choices are in
[`2026-11-05-radium-girls`](../tasks/2026-11-05-radium-girls/PLAN.md).

- **The slide is dark.** Its class is `palette-after-hours`, the talk's one dark
  slide, at its turn ([`theme.md`](../../docs/theme.md), "Dark palettes"). The
  watch follows the class, as it follows any palette class.
- **Only the case shows**, dimmed (`art` and `artDim`: the case band, lugs,
  strap and crown). At night, the movement does not show. At click 2, the `lume`
  piece fades in: the hour plots and the paint on the hour and minute hands,
  with no hand outlines, as a radium dial looks in the dark.
- **The lume is in the subject's colour, and the slide sets the subject to the
  paint's glow** (`style.css`, "THE LUME"). On this slide the paint is the
  subject, and paint is a substance, which may be a solid fill in a line colour
  ([`illustrations.md`](../../docs/illustrations.md), "Colour"). Not an
  oversight: the second would glow as well, but the second and its wash say
  "look here", and `scenecheck` allows them on a mark's mesh only. The rule is
  in `style.css`, not in the slide's `<style>`: Slidev scopes that, and
  `slidePalette` reads the palette from an element with the slide's classes
  only. Its selector names the palette class too, so `tools/palette.py` measures
  it in After-Hours.
- **The lume is overlays.** Each piece of it has the heights of the solid that
  it lies on (the chapter ring, a hand), as the Gears slide's span has
  (`lumeMeshes` in `watch/generate.ts`). Not an oversight: a solid of its own
  would stack on the hand, and lift the minute hand and the pivot on every
  slide. The paint on a hand is a lozenge inside the hand, so the hand's outline
  never covers it; an hour plot is a baton over the hour mark, which it hides.
- **The mechanism rests** (`watchAtRest: true`): no part that moves shows, so
  the article's figures are still and need no pause button.

## The Keeps Swinging slide

The How the Hairspring Keeps Swinging slide (the Keeps Swinging slide, for
short) is a backup slide, after the closing slide, for a question about how the
escape wheel's energy reaches the balance. In the article it is an appendix at
the end of Part 1 (`articleAppendix: 1`; [article.md](article.md), "The pages").
Its article text and speaker notes are the author's to write. It is a close-up
of the pallet fork with both its ends. It shows the pieces of the Escapement
slide's last clicks, the hairspring too, and the banking pins: it belongs with
that slide's aside, so it shows the watch as far as the talk has built it there.
Arrows show which part pushes which, live, as the parts touch. Clicks 0 to 2
build the lock up. Each later click plays one phase of a tick, 50 times slower,
and stops. The last click runs the ticks slowly. The physics, the options and
the evidence are in
[`2026-12-03-energy-flow-slide`](../tasks/2026-12-03-energy-flow-slide/PLAN.md);
the contacts and the phases are in
[The escapement's contacts](#the-escapements-contacts).

| Click | Stop      | What shows at the stop                                         |
| ----- | --------- | -------------------------------------------------------------- |
| 0     | `locked`  | the tooth on the stone                                         |
| 1     | `locked`  | and its line, and the way that the tooth's push turns the fork |
| 2     | `locked`  | and a banking pin on the fork                                  |
| 3     | `unlock`  | the jewel on the fork; the tooth on the stone                  |
| 4     | `cross`   | the tooth on the stone, its line far from the pivot, its turn  |
| 5     | `impulse` | the tooth on the stone; the fork on the jewel                  |
| 6     | `drop`    | none: the wheel turns free                                     |
| 7     | `landed`  | the next tooth on the other stone, and its turn; the other pin |
| 8     | `run`     | all the arrows, live, at each tick                             |

- **The arrows are live** (`watchPushes: true`; the layer
  `components/PushArrows.vue`, in `global-bottom.vue`, `FigureLayer.vue` and
  `slide-bottom.vue`). At each frame the layer asks the model for the
  mechanism's time (`WatchModel.mechanismTime`), and `PushMarker` in
  `watch/pushes.ts` gives the marks there. So an arrow comes and goes as its
  parts touch and part, and the tooth's line swings past the pivot at the
  let-off, while the step plays. It follows the model's clock as "tick" and
  "tock" do: the marks are the mechanism's phase, which may differ on a settled
  screen ([navigation.md](../../docs/navigation.md)). What a click shows or
  hides fades, as text does.
- **The phase says which parts push which** (`PHASE_PUSHES` in
  `watch/pushes.ts`; `phaseAt` in `watch/escapement.ts`): locked, the tooth on
  the stone and a pin on the fork; in the unlock, the jewel on the fork and the
  tooth on the stone; in the cross, the tooth on the stone alone; in the
  impulse, from the kick, the tooth on the stone and the fork on the jewel; in
  the drop, none; in the banking, after the strike, the tooth on the stone. The
  geometry says where they touch, and the way of the push: at right angles to
  the face that is touched. A test plays both ticks frame by frame and checks
  that the parts of each push touch (a gap under 0.05 watch px), so the slide
  cannot show a push that the picture does not. Not an oversight: in the banking
  the fork still touches the jewel, and the draw turns it onto the jewel, but
  that push gives the jewel about 3% of what the impulse does (the tooth's arm
  times the fork's turn), and an arrow on the jewel that came back after the
  drop confused the user, who chose to leave it out on 2026-12-04.
- **A contact moves smoothly as the parts roll and slide.** The jewel's D and
  the banking pins touch from their circles, not their polygons: a polygon's
  corners made the jewel's arrow jump from one to the next, 6.5 slide px apart.
  Where two faces lie flat on each other, or a corner passes over a corner, the
  corners whose gaps are within 0.05 watch px share the push, the nearer the
  more (`SHARE`): without it, the tooth's arrow jumped 11 to 23 px between the
  ends of the touch in the cross. A test checks each arrow frame by frame at
  1/50. Not an oversight: a wider share smooths more, but at 0.4 watch px the
  tooth's push turned toward the impulse face 8 frames before the let-off, and
  showed the draw wrong there.
- **The lock builds up over three clicks,** so that each click adds one idea:
  the tooth's push; its line and the way that it turns the fork, together, as
  the line is what the turn is about; and the pin that stops the turn. The watch
  stands at `locked`; only the marks change. The slide names what shows
  (`watchPushes: [tooth on stone]`, then `[tooth on stone, line, turn]`, then
  `true`), and each mark stays one element while later ones come
  ([navigation.md](../../docs/navigation.md)). A name that is not a push throws
  (`checkShown`), and `watch/deck.test.ts` resolves every slide's names at every
  click.
- **The cross** is the stop after the let-off, before the kick: the tooth pushes
  the fork alone, its line far on the other side of the pivot, and the fork runs
  ahead of the jewel. It is the moment where the wheel stops being held and
  starts to drive.
- **In the article,** the lock is one figure with three steps
  (`[figure 0-2: …]`). The figure of the unlock starts at the stop before, with
  its arrows, and a button that plays the step: "Play, 50× slower"
  (`slow motion` in `watch/article.ts`, an `article` button). The figure of the
  cross, the impulse and the drop has steps (`[figure 3-6: …]`): it starts at
  the unlock's stop, and each step forward plays the next phase at 1/50 and
  stops, as the talk's click does. So the reader sees which push wins, which way
  the parts go, and the arrows change as they do.
- **Slow motion moves the mechanism's time** (`watchSlow`; `BalanceClock` in
  `watch/model.ts`, "SLOW MOTION"). A stop is a moment of the first tick window
  (`stopTime` in `watch/escapement.ts`): the middle of its phase, so that each
  contact of the phase holds there; `locked` is 15 ms before the window, and
  `landed` 5 ms after it. A step plays the time on to the next time that the
  stop comes, at 1/50, and holds it there. The balance shows, where the running
  watch has it at that time, so it stands still with the fork. In the article, a
  figure at a stop is still, and has no pause button (`still` in
  `components/FigureLayer.vue`); the run's figure has one.
- **The time only goes forward.** A step back, or a step to a stop more than
  `SLOW_MOTION.reach` ahead, cuts to the stop one period later: the fork and the
  balance stand as at that stop, and the wheel is a tooth on. A jump shows the
  stop in the first period. A step to a stop counts as a move, as a rock by hand
  does (`moveEnd`): text that reads the picture (`after-watch`) waits for it.
- **The run is slow in each tick and fast between them** (`RunTable`). Each tick
  window, and `SLOW_MOTION.margin` on each side, plays at 1/50; the free swing
  between them at the watch's own speed. The speed eases between the two over
  `SLOW_MOTION.ramp`, 1 s of the screen, evenly in its logarithm
  ([navigation.md](../../docs/navigation.md), "A change of speed"). A period (2
  s, two ticks) then takes about 20 s on the screen, nearly all of it in the two
  ticks and the ramps. Not an oversight: the run does not fade out the free
  swing. A fade would hide the balance's swing, which is the energy's
  destination, and would cut the motion. In the free swing the lock's arrows
  stand still: the lock holds while the balance swings free.
- **The time scale shows the speed** (`watchTimeScale: true`) from click 3, as
  on the Whole Watch slide: "50× slower" at each stop and in each tick of the
  run, and through "1×" in the free swing (`speedUpText` in
  `watch/time-scale.ts`). Not "0.02×": it reads poorly. The run has no caption:
  the time scale says what it would. The lock (clicks 0 to 2) has no time scale:
  nothing has moved yet, and a speed with no motion says nothing. Each later
  stop keeps it, because the step to it was slow. In the article, a figure where
  nothing moves has no time scale (`timeScale` in `components/FigureLayer.vue`);
  a figure with a button shows it when the press plays the step.
- **The view is the named view `keeps swinging`**
  (`watch/keeps-swinging-view.ts`): the fork's outline and stones at both banks,
  and the jewel at rest, as large as they fit under the title and above the
  caption. Not an oversight: a fitted view of the fork would frame the whole
  circle that the fork could sweep about its pivot (a turning part's extent),
  about half the slide's height. The tilt is 20, as on the Escapement slide, so
  that the hairspring shows as a ribbon there too.
- **A push between a tooth and a stone is the tooth's,** at every moment: the
  force on the fork, which the article text explains, with the pin's or the
  jewel's. Not an oversight: at the lock, "the stone on the tooth" would show
  the stone holding the wheel back, but the arrow would point away from the
  fork, and the line would be about a force that the figure does not show. And
  the arrow at a contact would flip between stops, as if the force reversed. The
  user chose this on 2026-12-03. Between the jewel and the fork, the arrow is
  the push on the fork in the unlock, and the push on the jewel from the kick:
  where the energy goes.
- **The arrow points at the contact,** and its shaft lies on the part that
  pushes (`components/PushArrows.vue`). Its tip stops `LEADER_GAP` (10 px) short
  of the contact, as a leader's end does, so that the head does not hide the
  contact: at a lock, the tooth's tip on the stone. Not an oversight: an arrow
  that starts at the contact runs across a thin part that is pushed (a tooth's
  prong, a stone) onto the next part, and seems to push that; it also reads as a
  pull. The arrows are in the second, 4 px, as a leader is
  ([illustrations.md](../../docs/illustrations.md)).
- **A push between a tooth and a stone has its line, dashed, in muted,** from
  the contact to past the fork's pivot. At a lock, the line passes near the
  pivot, so the push cannot turn the fork: it presses the fork on its banking
  pin (the draw). After the let-off, it misses the pivot by far, on the other
  side, so it turns the fork. A push by the jewel or a pin is far from the
  pivot, and has no line.
- **Where the jewel does not touch the fork, the tooth's push has a turn:** a
  solid curved arrow in muted about the fork's pivot, the way that the push
  turns the fork (`PushTurn` in `watch/pushes.ts`). At a lock it shows why the
  fork does not unlock by itself: the tooth's push turns it onto its banking
  pin, and the pin's push holds it there. In the cross it shows the tooth
  driving the fork, the other way; in the banking, the draw turning the fork
  onto its pin. Not an oversight: where the jewel and the fork push each other
  (the unlock, the impulse), there is none. There the fork turns as both make
  it, and the tooth's turn alone would point against it: in the unlock, the
  jewel turns the fork against the tooth. The arrow is in muted, as
  [the drive arrow](#the-drive-arrow) is: what acts on the part, and it has the
  drive arrow's shape (`arcArrowShape` in `watch/generate.ts`). Its middle is on
  the line's nearest point to the pivot. Its radius is the line's distance from
  the pivot, so it is tangent to the line, to show that the line turns the fork,
  up to 1.4 times the lock's (`TURN_REACH`): each lock and the banking are
  within it. Not an oversight: after the let-off the line is 3.6 times as far
  out, and a tangent arc there was nearly straight, along the line beside the
  push's arrow, and read as a second arrow, not a turn about the pivot; it stays
  at that radius instead. It sweeps 160° at every radius (`TURN_SWEEP`), in the
  drive arrow's proportions, so an arc farther from the pivot is bigger, as the
  line's arm is longer: the cross's is 1.4 times the lock's. The user chose
  160°, with 120° to try if it looks too big. It is drawn in the plan and
  projected, so at the tilt it stays tangent and round the pivot's post. The
  fork's pivot circle is as small as every arbor's (`ARBOR_RADIUS`), so that the
  arc clears it.
- **The caption waits for the step** (`after-watch`), and shows at its stop
  only. The title has the paper's outline, because the balance's rim runs behind
  it.
- **Tests:** `watch/slow.test.ts` (the stops' order, a step at 1/50, the cut on
  a step back, the run's speeds, the stills, a step as a move) and
  `watch/pushes.test.ts` (each phase's pushes touch, frame by frame through both
  ticks; each arrow moves smoothly; each stop in its phase; the lines at a lock
  and after the let-off; the line reaches past the pivot; the turns; the arc
  tangent to its line near the pivot at every frame, with the same sweep; what a
  slide shows).

## Balance rim motion

Four radial screws make the rim's swing visible on the cover and the Balance
Wheel slide. Their heads point outward from the rim and turn with the balance
group. Each head has a slot on its outward face. The rim, arms, and hub retain
their continuous outline.

`BALANCE_SCREWS` in `watch/generate.ts` holds the count, dimensions, and angular
phase. `balanceScrewMeshes` centres them on the rim's assigned height. The
screws use the subject's outline and pale face colours. Their line widths stay
fixed on the screen as the view zooms.

The screws belong to the `balance wheel` piece, so they flash and fade with it.
On the Hairspring slide, they fade with the balance, so only the spring, collet,
and stud remain. On the Balance Wheel slide, they fade in with the wheel. The
camera target, zoom, and mechanism timing remain unchanged.

## How a slide shows the watch

A slide names what it shows, and the layer moves the watch there from what is on
the screen ([`navigation.md`](../../docs/navigation.md)). A new slide needs no
code: its frontmatter names the pieces, and the view and the move follow from
them. The Hairspring slide is the example:

```yaml
art: [hairspring, collet, stud] # the pieces shown; the rest fades out
artView: hairspring # a named view, to match the diving board
artFlash: # flashes before the camera moves
  [
    balance wheel,
    balance staff,
    hairspring,
    collet,
    stud,
    roller,
    impulse jewel,
  ]
artMoveWith: all # the whole watch is on the screen while the camera zooms in
artTilt: 20 # degrees: shows that the spring is a ribbon
artClicks: # what changes at a click, from that click on
  2:
    watchAtRest: true # the balance comes to rest while the diving board covers it
  3:
    watchAtRest: false # it starts to swing again
clicks: 3
```

### Pieces

Each mesh of the watch belongs to one piece, with a name that a slide uses
(`Scene.pieces`; each solid names its piece where `watch/generate.ts` draws it).
`art: all` shows every piece but the marks that only a slide that names them
shows: the Gears slide's spans, the Gear Train slide's one-step wheel and raised
strap, the Mainspring slide's props, the motion works with the Hour Hand slide's
one-step hour wheel, the lume, and the banking pins (`inAll: false`,
`webgl/scene.ts`).

| Pieces                                                                                | What they are                                                                                                                                        |
| ------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `escape wheel`, `fourth wheel`, `third wheel`, `centre wheel`                         | a train wheel with its hub                                                                                                                           |
| `escape pinion`, `fourth pinion`, … ; `escape arbor`, `fourth arbor`, …               | its pinion; its arbor, which stands on the wheel                                                                                                     |
| `barrel`, `mainspring`, `barrel arbor`                                                | the barrel; the arbor has the key's square                                                                                                           |
| `balance wheel`, `balance staff`, `hairspring`, `collet`, `stud`                      | the balance wheel with its screws, and the spring                                                                                                    |
| `roller`, `impulse jewel`, `pallet fork`                                              | the rest of the escapement                                                                                                                           |
| `banking pins`                                                                        | the two pins that the fork's lever rests on at its banks ([The escapement's contacts](#the-escapements-contacts))                                    |
| `fourth wheel span`, `escape pinion span`; `… span plain`                             | the Gears slide's span, in the flash's colours; in the gear's own inks, to flash                                                                     |
| `escape wheel drive`, `fourth wheel drive`, `third wheel drive`, `centre wheel drive` | the [drive arrow](#the-drive-arrow) on that wheel                                                                                                    |
| `escape hand`, `escape ghost`                                                         | the Escapement slide's [hand on the escape wheel](#the-hand-on-the-escape-wheel), and its dashed ghost                                               |
| `one-step wheel`, `raised strap`                                                      | the Gear Train slide's one-step wheel, and the strap above it                                                                                        |
| `cannon pinion`, `minute wheel`, `minute pinion`, `minute arbor`, `hour wheel`        | the [motion works](#the-motion-works)                                                                                                                |
| `one-step hour wheel`, `one-step hour hand`                                           | the Hour Hand slide's one-step wheel, and its hand                                                                                                   |
| `mainspring stud`, `mainspring rest`, `winding key`                                   | the Mainspring slide's props; the story shows the key                                                                                                |
| `seconds hand`, `minute hand`, `hour hand`, `centre pivot`, `chapter ring`            | the dial side                                                                                                                                        |
| `case band`, `strap`, `lug`, `crown`                                                  | the case                                                                                                                                             |
| `lume`                                                                                | the paint on the hands and the hour marks ([The Reading a Watch in the Dark, World War I slide](#the-reading-a-watch-in-the-dark-world-war-i-slide)) |

A new part of the model names its piece when it is drawn (`solids.add`), and a
slide can show it at once. `watch/deck.test.ts` fails if a slide names a piece
or a view that does not exist.

### A slide and a click say it the same way

A slide gives the watch's state at click 0. A click changes it from that click
on, with the same keys, in a block under `artClicks`; a later block changes it
again. A block holds the keys that say a state (`CLICK_KEYS` in
`watch/state.ts`; each is in [The keys](#the-keys)), and its step keys: the
flash settings, `artAfterFlash`, `artLater`, `artCut` and `artGoLater`. These
are about the step into their click (or into the slide, on the slide), so they
do not carry on to later clicks. `artMoveWith` and `artMoveAlso` are about the
step into the slide, so they are on the slide only. A value says what is so, not
what to do: `watchAtRest: true`, not "settle". So a block can repeat what is
already so, and the layer decides how to get there (the settle waits for the end
of a swing; a spin waits for the fade).

### What the camera frames, and what shows

Two keys say what shows:

- **`art`: what shows.**
- **`artView`: what the camera frames.** It is a named view, or a list of pieces
  that the view fits ([Fitted views](#fitted-views)). Without it, the view fits
  what shows.

**To add pieces without moving the camera, show more pieces and keep the
frame**, at a click or on a new slide. On the Gears slide, each click shows more
or other pieces and the slide's `artView` stays the gears. The Balance Wheel
slide shows more than the Hairspring slide, and both name the view `hairspring`.
To show fewer without moving the camera, do the same: the Escapement slide
frames all its pieces while click 1 shows the escape wheel alone.

A list repeats less with YAML anchors and aliases: `art: &gears [...]` names the
list, and `*gears` uses it again. A list of pieces can hold lists, which are
flattened, and a piece that is there twice shows once. So
`[*gears, pallet fork]` is the gears and the fork. An anchor holds only within
one slide's frontmatter. A list can hold `all`: every piece that `art: all`
shows. So `[all, hour wheel]` is the whole watch and a mark that `all` leaves
out (the Whole Watch slide).

```yaml
art: &gears [fourth wheel, fourth arbor, escape pinion, escape arbor]
artView: *gears # the camera frames the gears at every click
artClicks:
  1:
    art: [*gears, pallet fork, escape wheel] # more shows; the camera stays
```

### Fitted views

When `artView` is a list of pieces, or there is none, the view fits those
pieces, or what shows (`fittedView` in `watch/generate.ts`): as large as they
fit in `FIT_WIDTH` across and in a band's height, with their middle at the
band's middle. A tall picture fills the band; a wide one fills `FIT_WIDTH`
instead. The main focus is on the left, and the callouts use the room on the
right.

**The picture band** is where the Gears slide's gears show on the screen, under
the subtitle (`PICTURE_BAND`): 138.44 to 537.53 px, a margin of 14.47 px above
the slide's bottom. The Gears slide set it, and the slides after it are drawn to
the same height. Its numbers come from the gears' earlier fit: their plan in 420
px, halfway between the subtitle's baseline (110.7 px, as measured in the
browser) and the slide's bottom. `watch/deck.test.ts` fails if the Gears slide's
view changes. If the theme's title or subtitle changes size, measure the
baseline again and decide where the band goes.

**The slide band** (`artBand: slide`) is the slide's whole height, with the
picture band's bottom margin at the top too: for a picture that may run behind
the title (the Mainspring slide from click 3, and the Hour Hand slide).

**A picture that takes less than 60% of the slide's width is centred in the
slide's left 60%** (`FIT_FOCUS`). A wider picture starts at `FIT_LEFT`. The
middle is at whichever is further right, so a picture never comes nearer the
left edge than `FIT_LEFT`, and no width makes it jump. (From 556 to 588 px wide,
that keeps it 16 px from the edge, a little right of the centre.) The view tilts
about the pieces' middle, so the middle stays where it is at any tilt. A piece's
extent is where it reaches at any time: a turning part's whole circle, and the
spring's reach over a swing.

**A slide can set the picture's right edge instead** (`artRight`, in px of the
slide), when its gap to the text matters more than the rule: the Gears slide.
The edge is the extent, at the middle of the outline, so the ink reaches half
the outline's width further. The key is part of what the camera frames, so a
click that changes it moves the camera. It needs a fitted view: with a named
view, it stops the deck at load.

**A band's margins are on the screen.** The fit takes each piece's extent as the
tilted camera shows it, with that piece's own heights: at a tilt, the plan is
foreshortened, a low part shows lower and a high part higher. So a picture fills
its band at any tilt, with the same margins as at tilt 0. The camera is
orthographic (`viewProjection` in `webgl/renderer.ts`), so this is exact for
each extent. The projection and the tilt's axis are choices of look, not limits
([webgl.md](../../docs/webgl.md), "The house style in 3D"). So every picture at
a tilt shows in the same band as the Gears slide's gears: a fit of the plan
alone left about 29 px under the whole movement.

The named views (`cover`, `hairspring`, `crown`, `centred cover`; `views()` in
`watch/generate.ts`) are for pictures that must match other art: the cover's
title, the cover in the article's first figure (`centred cover`), and the diving
board, whose numbers are copied from the hairspring view
(`art/diving_board.py`). The Whole Watch slide's views
(`whole watch motion works`, `whole watch barrel`, and the rest:
`wholeWatchViews` in `watch/whole-watch.ts`) each frame one touch
([The Whole Watch slide](#the-whole-watch-slide)). The view `keeps swinging`
frames the pallet fork from end to end
([The Keeps Swinging slide](#the-keeps-swinging-slide)). Only a named view can
turn (`artTurn`).

### The one rule

Every change of the watch, between clicks or slides, follows one rule
(`webgl/timeline.ts`). From the shown pieces A to the shown pieces B, with D the
pieces on the screen while the camera moves:

1. A becomes D: what is not in D fades out, then what D adds fades in (0.8 s
   each).
2. The camera moves (1.8 s) and changes its angles, its tilt and its turn at the
   same time (1.5 s): zooming in, it moves and then changes its angles;
   otherwise the reverse. With `artMove: together`, it does all at the same time
   (2.5 s; the Whole Watch slide). The later click of the step says which, in
   either direction (`stepMove`), so a step back is the step forward, reversed.
   If D is empty, nothing is on the screen, so the camera jumps. The order is a
   choice of look, not a limit ([webgl.md](../../docs/webgl.md), "Motion and
   slides").
3. D becomes B, as in 1. Of the pieces that fade in, those that the click names
   in `artLater` fade in after the others, and those in `artAfterFlash` after
   the flash.

The pieces that the click names in `artCut` do not fade: they go, or come, at
once, before the others fade (the Mainspring slide's stud). The pieces that the
click names in `artGoLater` are in D: they stay on the screen while the camera
moves, and go in step 3 (the Gear Train slide's drive arrow).

`artLinger` lists outgoing groups in their fade order. First, pieces outside
these groups fade out. Each group then pauses for its declared seconds and fades
out. Later groups remain visible until their turn. The camera waits until all
groups have faded out. Each pause starts when the preceding fade ends. It
applies only to the declared click. A jump skips the pause. A new target cancels
the remaining pause and starts from the current picture.

D is the pieces that A and B both show (the default), all the pieces of either
(`artMoveWith: all`: the opening, which zooms in with the whole watch on the
screen), or none (`artMoveWith: none`: the Gears slide). `artMoveAlso` adds
pieces of either slide to D: on the step forward they come before the camera
moves, and on the step back they go after it (the hands, on the step from the
Whole Watch slide to the cover's picture). `artMoveWith` and `artMoveAlso` are
on the later of two slides and apply to the step between them in either
direction. Without a camera move, A becomes B directly. So the Balance Wheel
slide's balance fades in alone; on the way to the Escapement slide, the camera
zooms out with the Balance Wheel slide's picture, and then the escapement fades
in; going back runs it in reverse.

A fade fades its pieces as one picture over the pieces that stay (`Frame.fade`
in `webgl/scene.ts`). A change during a fade (a fast click) first finishes it:
in, if the new state shows every fading piece, else out. A camera move goes on
from where it is. The navigation check waits for each step to end, so it does
not cut a fade short: `webgl/timeline.test.ts` tests this.

**Flashing and zooming must not happen together: the combined motion is too
visually busy and confusing.** A flash of pieces that are on the screen plays
first, and the change starts when it ends (the Hairspring slide). With
`artFlashAfterMove: true`, it plays after the camera and fades finish (the Whole
Watch slide). A flash of pieces that fade in plays when they are in (the Balance
Wheel slide). The pieces that the click names in `artAfterFlash` wait for that
flash and fade in when it ends (the Hour Hand slide's one-step hand). Nothing
flashes on a step back, so there they fade in with the others.
`webgl/timeline.ts` holds the flash count and all durations.

### The free spin

A slide can turn the train freely: smoothly and fast, not a tick at a time
(`watchSpin`: a speed, or `false`). The Escapement slide spins the escape wheel
alone; the Gears slide spins the fourth wheel and the escape pinion.

- **The train has a position of its own, in beats** (`TrainClock` in
  `watch/model.ts`). `Motion` turns every wheel and hand by its own degrees a
  beat times that position. So a spin turns every wheel at its own speed, in
  mesh, as the teeth say. Normally the position follows the mechanism's ticks, a
  whole number of teeth ahead: a tooth of the escape wheel is two beats. So
  after a spin, the stones meet the teeth as they did before it, and every wheel
  stays in mesh, on that slide and every other.
- **The clock does not know what shows.** The slide makes sure that nothing that
  would hold the escape wheel back is on the screen while it spins: `art` leaves
  the pallet out at each click of the spin. `watch/deck.test.ts` fails if a
  slide spins the train while the pallet fork shows.
- **A spin starts when the old picture has faded out** (`FADE_SECONDS` after the
  click), and speeds up in `SPIN_UP_SECONDS`. While the pallet fades, the wheel
  does not move, so it never turns through the stones. `watch/train.test.ts`
  fails if the fade's length changes, on the Escapement slide and on the step
  into the Gears slide.
- **A stop keeps the wheel spinning for `FADE_SECONDS`, while the pallet fades
  back in, and then until the next tooth reaches the pallet.** It stops there, a
  whole number of teeth ahead of the mechanism, and ticks with it from then on.
  The stop takes at most the fade, the time of one tooth and one tick. So a spin
  must be faster than the mechanism (`spinBeats`): a slower wheel's next tooth
  would never reach the pallet.
- **The train only goes forward**, as the mechanism's time does, but for the
  mechanism's recoil ([The escapement's contacts](#the-escapements-contacts)): a
  fast click back during a stop spins on; a stop before the spin has started
  leaves the wheel where it was. A jump shows a spin at full speed, or the train
  in step with the mechanism (`watch/train.test.ts`).
- **Not an oversight: one model, not a second wheel.** A second wheel that
  always spins would need every view to hide it, and a cross-fade between two
  wheels at one place, which the timeline does not have and which flickers in
  the depth test.

### Dimmed pieces

A slide can dim pieces, to keep the eye on the others (`artDim`: the Hour Hand
slide). A dimmed piece's colours are mixed toward the paper: $0.35 \times
\text{colour} + 0.65 \times \text{paper}$ (`WATCH_DIM` in `watch/state.ts`), as
the "Before clocks" slide's dimmed cards are at opacity 0.35. A part of the
picture is more like a card than a line of text, which dims halfway
(`--text-dimmed`; [slide-patterns.md](slide-patterns.md#text-dims)).

- **A dim is not an opacity.** A dimmed part still hides what is under it, and
  shows none of its own hidden lines (`Frame.dim` in `webgl/scene.ts`). So a
  dimmed part above a bright one covers it, as the Hour Hand slide's barrel
  covers a few of the centre wheel's teeth.
- **It eases in `DIM_SECONDS`**, after the camera moves and the old pieces fade
  out, before the new ones fade in ([The one rule](#the-one-rule)). So a zoom in
  shows the old picture bright, and then the dim.
- **It carries on to later clicks**, as `art` does, until a click sets
  `artDim: false`.

### The keys

A key that starts with `art` is the stage's: what `webgl/` does for any live art
(the pieces, the view, the moves, the fades). A key that starts with `watch` is
the watch model's own (its motion). Any other key that starts with `art` or
`watch` throws when the deck loads, with its name (`checkNames` in
`watch/state.ts`), so a misspelt key cannot do nothing.

| Key                                                       | Meaning                                                                                                                                                                                                                                                                                                                                                                                                                        |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `art: [hairspring, collet, stud]`                         | the pieces shown, or `all` (but the marks: [Pieces](#pieces)); no key hides the watch. A list may hold lists (YAML aliases)                                                                                                                                                                                                                                                                                                    |
| `artView: hairspring`                                     | what the camera frames: a named view (`cover`, `hairspring`, `crown`, `centred cover`), or a list of pieces to fit; none: the [fitted view](#fitted-views) of what shows                                                                                                                                                                                                                                                       |
| `artRight: 489`                                           | px of the slide: where a [fitted view](#fitted-views) puts its pieces' right edge; none: centred in the left 60%, or at `FIT_LEFT`. Only with a fitted view                                                                                                                                                                                                                                                                    |
| `artBand: slide`                                          | the band whose height a [fitted view](#fitted-views) fills: `picture` (default), or `slide`, the slide's height with the same margins, on the screen. Only with a fitted view                                                                                                                                                                                                                                                  |
| `artTilt: 20`                                             | degrees, towards the viewer's side (default: a named view's own angles, `View.angles`, as the globe's views have; else 0)                                                                                                                                                                                                                                                                                                      |
| `artTurn: 90`                                             | degrees: the watch turns clockwise on the slide, about the view's pivot, before the tilt; at 90, 3 o'clock is nearest the viewer (default as `artTilt`). Only with a named view ([webgl.md](../../docs/webgl.md), "The house style in 3D")                                                                                                                                                                                     |
| `artMove: together`                                       | how the camera goes on the step between the click before and this one, in either direction: `ordered` (default): it moves, then tilts and turns, or the reverse ([The one rule](#the-one-rule)); `together`: all at the same time, in 2.5 s (`mixCamera`); `fly`: over the globe, between two of its views ([globe.md](globe.md), "The flight")                                                                                |
| `watchAtRest: true`                                       | the balance is at rest, and the mechanism with it; `false` (default): it swings. To rest, it waits for its next extreme                                                                                                                                                                                                                                                                                                        |
| `watchRocks: 1`                                           | a hand holds the fork, with the balance away, and has rocked it this many times on the slide: a change rocks it once ([The fork, rocked by hand](#the-fork-rocked-by-hand)); `false` (default): the balance drives it                                                                                                                                                                                                          |
| `watchSlow: unlock`                                       | slow motion of a tick: a stop (`locked`, `unlock`, `cross`, `impulse`, `drop`, `landed`), which a step plays to at 1/50 and holds, the balance with it; or `run`: each tick at 1/50 and the free swing between ticks at full speed ([The Keeps Swinging slide](#the-keeps-swinging-slide)); `false` (default): none. Not with `watchAtRest: true`, `watchSpin`, `watchRocks`, `watchMainspring`, `watchLapse` or `watchUnwind` |
| `watchSpin: 135`                                          | the train spins freely, at this speed in degrees a second of the escape wheel, faster than the mechanism's 12 ([The free spin](#the-free-spin)); `false` (default): it follows the mechanism, and a spin stops at the pallet                                                                                                                                                                                                   |
| `watchMainspring: wound`                                  | the Mainspring slide's stage: `free`, `wound`, `released`, `barrel` or `run down` ([The Mainspring slide](#the-mainspring-slide)); it says when the watch runs, so not with `watchAtRest`                                                                                                                                                                                                                                      |
| `watchUnwind: true`                                       | Unwind the spring with the barrel. Start wound on entry or a jump. At zero wind, keep the mechanism moving. Default false; incompatible with the story, a free spin or a rest.                                                                                                                                                                                                                                                 |
| `watchWind: true`                                         | Wind the running spring instantly at the declared click, before the camera moves. Requires `watchUnwind: true`. This setting does not carry to later clicks.                                                                                                                                                                                                                                                                   |
| `watchLapse: 1440`                                        | the time-lapse's speed-up, 1 (default) or more; a change eases while the camera moves ([The Whole Watch slide](#the-whole-watch-slide)). Not with `watchSpin`, `watchMainspring` or `watchAtRest: true`                                                                                                                                                                                                                        |
| `artDim: [barrel]`                                        | the pieces drawn dimmed, as at opacity 0.35 over the paper (`WATCH_DIM`), from that click on; `false` (default): none ([Dimmed pieces](#dimmed-pieces))                                                                                                                                                                                                                                                                        |
| `artHide: [hour hand]`                                    | pieces that `art` holds but that do not show, nor count in a fitted view, from that click on; `false` (default): none. Each must be in `art` ([The Whole Watch slide](#the-whole-watch-slide))                                                                                                                                                                                                                                 |
| `globeLeg: east`                                          | on a story map's view: the last leg of its voyage that shows, with the ship at its end, from that click on; `false` (default): none ([`globe.md`](globe.md), "The marks")                                                                                                                                                                                                                                                      |
| `globeMarks: [scale, wind]`                               | on a story map's view: its marks that show, from that click on; `false` (default): none ([`globe.md`](globe.md), "The marks")                                                                                                                                                                                                                                                                                                  |
| `watchTickTock: true`                                     | the words "tick" and "tock" show each time a tooth lands on a pallet stone ([Tick and tock](#tick-and-tock)); `false` (default): they do not                                                                                                                                                                                                                                                                                   |
| `watchEscapeHand: true`                                   | the `escape hand` and the `escape ghost` point at 12 when the click shows, and the ghost turns at half the hand's speed ([The hand on the escape wheel](#the-hand-on-the-escape-wheel)); `false` (default): they turn with the escape wheel                                                                                                                                                                                    |
| `watchTimeScale: true`                                    | the time scale shows the speed-up, live, in the lower right corner ([The Whole Watch slide](#the-whole-watch-slide)); `false` (default): it does not                                                                                                                                                                                                                                                                           |
| `watchPushes: true`                                       | an arrow at each push between the escapement's parts, live, as they touch, with its line and turn ([The Keeps Swinging slide](#the-keeps-swinging-slide)); a list: only the pushes named (`tooth on stone`), their lines if it names `line`, and the turn if it names `turn`; `false` (default): none                                                                                                                          |
| `artFlash: [balance wheel]`                               | pieces that flash, on the step forward into the slide (on the slide) or into the block's click (in `artClicks`) only; it does not carry on to later clicks ([`stem/docs/illustrations.md`](../../docs/illustrations.md), "Flash")                                                                                                                                                                                              |
| `globeFlash: [crash]`                                     | on a story map's view: of `globeMarks`, the marks that flash, on the step forward into the slide or the block's click only; it does not carry on to later clicks ([`globe.md`](globe.md), "The marks")                                                                                                                                                                                                                         |
| `artFlashAfterMove: true`                                 | flash after the camera and fades finish; false (default): use the ordinary flash order. This setting carries to later clicks. The Whole Watch slide uses it.                                                                                                                                                                                                                                                                   |
| `artMoveWith: all`                                        | on the slide only: what is on the screen while the camera moves, on the step between this slide and the previous one: `common` (default), `all` or `none`                                                                                                                                                                                                                                                                      |
| `artMoveAlso: [hour hand]`                                | on the slide only: pieces of either slide that are also on the screen while the camera moves, on the step between this slide and the previous one: they come before the camera moves into this slide, and go after it moves back. Not with `artMoveWith: all`                                                                                                                                                                  |
| `artCut: [mainspring stud]`                               | of the pieces that go or come on a step into the slide (on the slide) or into the block's click (in `artClicks`), those that do so at once, with no fade, before the others fade; it does not carry on to later clicks                                                                                                                                                                                                         |
| `artAfterFlash: [one-step hour hand]`                     | of the pieces that fade in on the step forward into the slide (on the slide) or into the block's click (in `artClicks`), those that fade in after the flash; only with `artFlash` at the same click, and not a piece that flashes; it does not carry on to later clicks                                                                                                                                                        |
| `artLater: [case band]`                                   | of the pieces that fade in on a step into the slide (on the slide) or into the block's click (in `artClicks`), those that fade in after the others; it does not carry on to later clicks                                                                                                                                                                                                                                       |
| `artGoLater: [fourth wheel drive]`                        | of the pieces that go on a step into the slide (on the slide) or into the block's click (in `artClicks`), those that stay on the screen while the camera moves, and go after it; it does not carry on to later clicks                                                                                                                                                                                                          |
| `artLinger: [{pieces: [centre wheel drive], seconds: 1}]` | ordered outgoing groups; each pauses for its declared seconds, then fades out before the next group pauses; the camera waits for all groups; applies only at the declared click                                                                                                                                                                                                                                                |
| `artClicks: {1: {art: […]}}`                              | on the slide only: for a click, the values of the keys that say a state (`CLICK_KEYS`) from that click on, and its flash settings, `artAfterFlash`, `artLater`, `artCut`, `artGoLater`, `artLinger` and `watchWind` ([A slide and a click](#a-slide-and-a-click-say-it-the-same-way))                                                                                                                                          |

`watch/state.ts` checks each key, and a key of the wrong kind stops the deck at
load with the key's name.

- **A step animates, a jump does not** (`watch/navigation.ts`,
  [`navigation.md`](../../docs/navigation.md)). A step is one click, or the next
  or the previous slide. A jump (a reload, a link, the overview) shows the
  slide's state at once. A step during a move is a jump too: while the stage's
  change (with its flash and the model's story) or the board's story runs, or
  less than `BURST_MS` after a press that jumped (`global-bottom.vue`,
  [`navigation.md`](../../docs/navigation.md), "A press during a move").
- **The flash plays only on the step forward into the slide or the click that
  names it.** It points to where the camera goes, or to what fades in. Going
  back to the cover zooms out with no flash, and so does going back from the
  Balance Wheel slide to the Hairspring slide. A click that changes nothing else
  does not cut a flash short.
- **The settle:** the balance waits for its next extreme (at most half a period,
  1 s), then moves to rest in 0.78 s, with no jump in angle, speed or
  acceleration where it starts. The rest of the mechanism stops with it.
- **The mechanism's time only goes forward.** A resume swings on to the opposite
  extreme.
- **Keep text out of the watch's way.** On the Hairspring slide the hairspring
  is about 105 to 445 px across, on the left. Callouts go on the right.
- **The Mechanical Marvels section title fades as the watch flashes**: the
  `watch-zoom` transition, between Mechanical Marvels and the Hairspring slide
  only. The new slide's text comes in after the camera's move, in either
  direction: `global-bottom.vue` sets `--watch-text-delay` from the stage
  (`viewEndAt` in `webgl/timeline.ts`). Forward, the text waits for the flash
  and camera move. Back to Mechanical Marvels, it waits for the fade, tilt, and
  camera move.
- **A click's text can wait for the balance to rest.** `global-bottom.vue` sets
  `--watch-rest-delay` from the model (`untilRest` in `watch/model.ts`): the
  time until the balance is at rest, or 0 if it is not going to rest.
- **A click's text can wait for the watch's change to end.** `global-bottom.vue`
  sets `--watch-end-delay` from the stage (`endAt` in `webgl/stage.ts`): the
  time until its last fade, camera move, flash or story move ends, or 0 if
  nothing is still to come.
- **Each step sets the three delays, on every slide** (`showDelays` in
  `global-bottom.vue`), and on a slide with no watch each is 0. A delay that
  stays from a step before holds back the text of the slides after it. The smoke
  check cannot show that
  ([`navigation.md`](../../docs/navigation.md#validation-fast-smoke-navigation)).
- **The first block of `slides.md` is hidden and has no content.** It keeps deck
  metadata separate from the visible cover. Its `transition` sets the default
  for all slides. Mechanical Marvels overrides that default.
- **A click that changes the watch needs a `[click]` line** in the speaker
  notes, as for any click.
- **The watch's layer paints the paper behind a `art:` slide**, because that
  slide is see-through. When the watch hides (no `art:`, or the diving board
  covers it), only the canvas fades; the layer stays. Fading the whole layer
  left the page's white behind the Hairspring slide while the watch was hidden.
  The still's layer (`slide-bottom.vue`) does the same in print and in the
  overview: where the board covers the still, only the still hides.
- **The slide's text paints over the watch** because the slide's layout is
  positioned. A slide with its own layout must keep that.

## The explorer

`pnpm explore` serves a page (`watch/explorer/`) that shows the live watch with
a camera that you move. Open the address that it prints. `pnpm dev` serves it
too, at `/watch/explorer/`, and prints that URL. Use it to choose a slide's view
and tilt before you write its frontmatter or a named view.

- **The keys:** W, A, S and D move the picture, Q and E tilt it, the left and
  right arrows turn it, and Z and X zoom. With Shift, each is 4 times faster. A
  drag moves the picture, and the mouse wheel zooms about the pointer. Keys 1 to
  5 show or hide the case, the chapter ring, the strap, the motion works and the
  hands; "Each piece" lists every piece.
- **The tilt, the turn and the keys' zoom keep what is at the cross in place**:
  where a fitted view puts the middle of a narrow picture
  ([Fitted views](#fitted-views)). So a picture that "Fit what shows" frames
  stays in place while it tilts. The fit is at turn 0, as a slide's is: at a
  turn, the picture keeps its size, and its box may not fit.
- **The mechanism runs as in the deck**: the page runs the deck's own model
  (`WatchModel`), at one of the deck's speed-ups (`watchLapse`), and a change of
  speed eases as in the deck. The menu lists each speed-up with the slides and
  clicks that use it. It also offers slow motion, 1/10× and 1/100×
  (`SLOW_SPEED_UPS`), to follow the escapement's contacts
  ([The escapement's contacts](#the-escapements-contacts)); the deck has none.
- **"Pose" shows a slide at a click as the deck does**: its camera, its pieces,
  the pieces that it dims, and its motion (`deck-poses.ts` reads `slides.md` and
  the pages that it imports, in the browser, with Slidev's parser). It offers
  the watch's poses only: the page draws the watch alone, and the globe's
  cameras come from its story maps ([globe.md](globe.md)). "Restart" runs the
  pose's motion again from its start. A change of the speed-up ends the pose's
  motion, and a change of the pieces ends its dim; a change of the camera ends
  neither.
- **The page shows the view that it draws**: the tilt, the turn, and the view's
  scale, shift and pivot. "Copy the view" copies them as JSON, which a named
  view (`views()` in `watch/generate.ts`) can take. The address holds the page's
  state, with the pose whose motion runs and the pose whose dim shows, so a
  reload or a link opens the same picture (`address.ts`).
- **The guides** are the picture band, the left 60% of the slide and its middle,
  and `FIT_LEFT`. G shows or hides them.

The page draws with the deck's renderer and model, in Ledger's palette: it
imports the palette's CSS and puts its class on `<html>`, as a talk's palette
addon does, and `slidePalette()` reads it. It is not part of the deck, but
validation checks its code: `pnpm typecheck`, `pnpm lint`, and `pnpm test` for
the address (`address.test.ts`). Its `vite.config.ts` lets the server read the
whole repo, because the theme is a link out of the talk.

## Line widths when the view zooms

When the camera zooms into the watch (to the hairspring, $s = 250/56 \approx
4.46$), each line keeps its width on the screen. So parts must not meet only
through their ink. Where two parts touch, one is painted over the other (the
pallet fork over the escape wheel, each wheel's teeth over the pinion it
drives), or their outlines meet on their centre lines (tooth tips on the root
circle). Keep it so when you change `art/watch_design.py` or `watch/`.

Not an oversight: the lines do not scale with the zoom. At 4.46× they would be
9–18 px, and no contact in the hairspring view needed it. To check the art
again, run the contact check in the zoom-line-contacts task.

## Budgets, as measured

On the speaker's laptop (120 Hz), 2026-09-29, on the real talk (the webgl-watch
task, `evidence/`):

| What                                                    | Chromium   | Firefox                                 |
| ------------------------------------------------------- | ---------- | --------------------------------------- |
| JS per frame, the whole watch at the laptop's full size | 1.0–1.2 ms | about 1 ms                              |
| GPU per frame (with `gl.finish()`)                      | 0.7–0.9 ms | 2–3 ms                                  |
| A fade frame (two pictures and a mix)                   | the same   | the same                                |
| Frames over 25 ms on the watch slides, after load       | 0          | 0                                       |
| Frames over 12.5 ms in the opening (the 120 Hz gate)    | 0          | 2 in a laptop run, 0 in a projector run |
| WebGL contexts: a slide, the presenter view, the export | 1, 2, 1    | 1, 2, 1                                 |

This timing sample predates the lower oscillator adopted on 2026-10-01. The
current art's back-row measurements are in [measurements.md](measurements.md).

## The diving board

The Hairspring slide ends with the diving board: `components/DivingBoard.vue`,
which inlines `public/diving-board.svg`. There is one live board for the whole
talk, in the watch's layer (`global-bottom.vue`), above the canvas. The
Hairspring slide's frontmatter names its targets, as it names the watch's
(below), and the layer moves the board from what is on the screen to each
target, in either direction ([`navigation.md`](../../docs/navigation.md)).
`art/diving_board.py` writes the SVG: edit the script, not the SVG. It is a
straight diving board over the edge of a pool, which stands for the hairspring
without its coils: the talk says why a spring swings, and the spiral would
distract. Ground on the left, pool on the right. The board is over the pool for
two thirds of its length. The ground, the stand and the pool's walls are faces
in the ground's wash (warm): lit faces are the wash moved toward the paper, and
shaded ones (the walls, the stand's side) toward the ground's line. The water is
the water's wash (blue), solid, with light ripples, and its edge on the walls is
the water colour. Water and ground are material roles of the theme, so a theme
cannot swap their colours by accident ([theme.md](../../docs/theme.md), "The
pairs"). The pool has no near wall, and the ground has no front: both go on in
front, as if they ran far past the bottom of the slide, and the drawing is
cropped there (it is 452 px tall, so its bottom is the slide's). The drawing is
the slide's whole width (980 px, its viewBox starting at x 50, so the drawing's
x 0 is the slide's x -50). The ground and the stand run off the slide's left
edge.

**The pool and the ground end at a sharp vertical cut.** `pool_right` in
`art/diving_board.py` sets the endpoint. A rectangular SVG clip cuts the pool,
ground, and stand at that endpoint. It adds no wall or outline. The straight
edge keeps the drawing separate from the text. The
[pool-edge task](../tasks/2026-10-03-pool-edge/PLAN.md) holds the earlier
comparisons and measurements.

The board ends on the hairspring's rest shape, at the hairspring's place on the
left (`SLIDE_ORIGIN` and `SPRING_CENTRE` in the script). Nothing is hidden by
paper (it is not an art colour): the ground is clipped round the stand's
outline. The component sets `overflow: visible` on the SVG: the curling board
rises above the drawing's top edge, into the slide title's space, and must not
be cropped there. Ground and water are not the same colour on purpose: a blue
ground beside white water read as a pool of the wrong colours.

```yaml
board: 1 # the board and the rest shape fade in; the board bends, holds, lets go and swings at 1 Hz
boardCurl: 2 # the pool and the stand fade, the board winds into the spiral, then fades out
```

`watch/board.ts` checks the keys (`boardState`), as `watch/state.ts` checks the
watch's: each is a click number, in this order.

| Click | The slide                                                                                                                                                  |
| ----- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1     | `board: 1` fades the board in over the watch, and it bends, holds, lets go, swings                                                                         |
| 2     | `boardCurl: 2` fades the pool and the stand, and the board winds into the spiral. Then the board fades out, the watch fades in, and the sentence is edited |
| 3     | `watchAtRest: false`: the balance starts to swing again                                                                                                    |

**The board covers the watch while its picture shows.** The picture (the board,
the pool and the stand) shows from the board's click until the board's clock
passes the end of the curl (`pictureShown` in `watch/board.ts`). The board's
component emits `cover`, and the layer under it hides the watch:
`global-bottom.vue` fades the canvas out and stops the stage, and
`slide-bottom.vue` hides the still. It also emits `busy` while its story (a
bend, a curl or an uncurl) runs: a press then jumps.

**A hidden watch goes to its target at once.** When the canvas has faded out
(its 0.3 s fade, with a margin: 400 ms), the stage jumps to the last state that
it was given, and stops. If the watch's state changes while the canvas fades out
or is hidden, the stage first makes that jump, and then moves to the new state
as usual. So the watch comes back in the state of its click, however fast the
clicks came: a camera move from the cover that the board covers at click 1 ends
under the board, and the Balance Wheel slide's fade starts from the Hairspring
slide's view. A move that nobody sees has no reason to go on. So the hand-off
needs no click and no key: it happens when the curl ends, which only the board's
clock knows (the curl waits for the next bottom of the swing). Going back, the
clock crosses the same time in the reverse order: the edit is undone, the board
fades in over the hairspring, and the board uncurls. The hand-off runs with the
edit: it fades two pictures of the same shape, so it moves nothing. Why:
[`2026-10-04-board-handoff`](../tasks/2026-10-04-board-handoff/PLAN.md).

The callout appears with the board at click 1: a leader and the sentence "Bend
it away / from straight, / it pushes back", in ink. After the curl, on the
board's clock, the sentence is edited in the accent, in reading order: "Bend" is
struck out and "Wind" written above it, then "straight" and "this spiral". It
then reads "Wind it away from this spiral": the label names the new rest shape,
the spiral that the dashed outline has become. Not an oversight: the new word is
not "rest". The board's straight line is a rest shape too, so "straight → rest"
says that the board had none; what changes is the shape. Each step is a quarter
of `Timeline.edit` in `art/diving_board.py` (`editStep` in `watch/board.ts`).

- **The sentence is HTML in `components/DivingBoard.vue`, not text in the SVG.**
  All else being equal, use the simplest tool for the job, and HTML is simpler
  than SVG for text: the browser lays it out, so a strike is its word's width,
  with no font metrics in the generator. It fades with the leader
  (`data-layer="rest-callout"`), as text does: in `--text-fade`, and it fades in
  only after `--text-fade`, when the text that it replaces is gone
  ([slide-patterns.md](slide-patterns.md#text-fades)). So the Balance Wheel
  slide's sentence, in the same part of the slide, never shows on top of it.
- **The leader points to the line "from straight,".** Its baseline starts at
  `LeaderDesign.label`, which the SVG's root gives the page (`data-label-x`,
  `data-label-y`). The leader joins "straight" to the straight outline, and,
  after the edit, "this spiral" to the spiral. The root also gives the top of
  the board's swing (`data-swing-top`): an article's figure of the board is
  cropped there (`BOARD_SWING_TOP` in `watch/article.ts`, which a test keeps
  equal to it).
- **Not an oversight: the lines are 2.1 em apart from the start.** That is room
  for a written-in word, so the edit moves no line. Lines that spread apart
  during the curl were judged too much motion.
- **The edit waits for the curl to end**, so that one thing moves at a time, and
  the leader never joins "straight" to the spiral for long.
- 35 px, sentence case, weight 600, left of the column right of the picture. The
  options for its place, case and timing are in
  [`2026-10-04-hairspring-sentence-placement`](../tasks/2026-10-04-hairspring-sentence-placement/PLAN.md).

Dashed, unfilled outlines show the board at zero deflection. They stay fixed
during the bend, hold, and swing. The full 3D outline helps the audience see the
straight board's depth. At the actual curl start, the ghost becomes one open
line along the edge that becomes the viewer-facing ribbon edge. Parallel thick
dashed edges clutter the shallow view during the curl and on the final spring.
The single line retains the rest shape with less clutter. This is a deliberate
choice, not a missing edge. It curls on the board's clock into the spring
ribbon's upper edge, closest to the viewer.

Before the curl, the leader ends near the straight board's right tip. At the
switch to one edge, optimization starts at that edge's closest point to the
elbow. The generator then selects a path across the entire curl with dynamic
programming. It integrates leader length, bend angle, and squared endpoint
velocity perpendicular to the final segment. Each step uses the physical frame
duration and the midpoint segment direction. Contacts lie on the exact cubic
edge, sampled by rays from the elbow. The selected path is globally minimal on
that sampled contact graph. The weights favor lower perpendicular speed and
allow longer lines. Motion along the leader has no movement penalty. Stronger
movement weighting can therefore increase rapid movement along the line. The
[weight-tuning task](../tasks/2026-10-04-leader-path-comparison/weight-tuning/README.md)
compares this tradeoff. `LeaderDesign` in `art/diving_board.py` holds the
weights, angular sampling, and stroke width. The
[quarter-bend task](../tasks/2026-10-04-leader-path-comparison/selection-and-layering/quarter-bend/README.md)
records the selected bend coefficient. The sentence stays on the right.

When the curl ends, the rest shape stays while the moving board fades out. The
ghost does not change during the crossfade because the two rest outlines match.
The real spring swings against this fixed reference at click 3. The component
stops its frame loop when the clock holds still. A jump to click 2 or 3 (a
reload, a link) shows the completed rest spring at once. The ghost fades out
when the audience leaves the Hairspring slide, with the balance's fade on the
Balance Wheel slide. The generator writes its paths, leader, and curl duration;
do not edit the SVG by hand.

The SVG draws the rest outline and callout after the board. The dashed reference
therefore stays above the board during bending and curling. The board's layer is
above the canvas, so the reference also stays above the live hairspring. The
slide's text paints above both: the curling board rises behind the title. The
Hairspring slide is see-through at every click, also while the watch hides,
because it has a board (`slide-bottom.vue`'s marker). The crossfade changes the
pieces below the reference; its stacking order stays fixed. The component
selects visible layers with `data-layer` attributes.
`uv run art/diving_board.py` writes the SVG; its `--check` verifies it. Run
`uv run art/test_leader_path.py` for the mathematical path checks. `pnpm test`
runs these checks with the TypeScript tests. The canonical validator runs both
through this script.

A click back from 2 uncurls the board: the curl plays backwards, as long as it
took, to the bottom of the swing, and the swing goes on. The pool and the stand
fade in at once. A click back from 1 fades the board out in its pose; the next
click 1 bends it from 0 again. `BoardClock` in `watch/board.ts` holds these
moves, and `watch/board.test.ts` tests them. The balance settles at click 2
(`watchAtRest: true`), while the board covers the watch. The watch is out of
sight, so the stage puts the balance at rest at once (below), and the hairspring
is at rest when it appears. At click 3 the clock's `resume` starts it: the cubic
from rest to the opposite extreme, which is the settle mirrored, so there is no
jump in angle, speed or acceleration where it meets the free swing. A click back
from 3 to 2 settles it again. The board's end and the hairspring at rest are the
same shape: laid over each other (a screenshot of the Hairspring slide at click
2 after the curl, and the board's last frame) they agree to about a pixel,
except for the real spring's stud and collet. The swing never damps, on purpose.

- **The component runs the clock, not the SVG.** A self-playing `<img>` cannot
  start on a click or play backwards on a click back.
- **Not an oversight: one board in the watch's layer, not one on each slide.** A
  copy on each slide cannot move between slides (the `slidev-practices` skill,
  "Clicks, slides and going back"). The Balance Wheel slide had its own copy,
  and its rest shape showed at once and then faded, going back from the
  Escapement slide
  ([`2026-10-04-backward-navigation`](../tasks/2026-10-04-backward-navigation/PLAN.md)).
- **The curl waits for the bottom of the swing**, where the board is still, so
  it has no jump in position or speed (up to one period, 1 s, after the click).
  The pool and the stand fade at once, through a class on the SVG root and a CSS
  transition in the file. While it waits, the component keeps the SVG's time
  inside the swing's one cycle, so the jump to the curl is between two equal
  poses. The times are the root's `data-` attributes (`swing-start`,
  `swing-period`, `curl-start`, `curl-duration`, `edit-duration`). The edit
  comes after the curl: a click back undoes it first, then uncurls.
- **The end of the curl is the hairspring at rest** (swing 0, the middle of its
  swing), at the hairspring's place and size on the Hairspring slide, with the
  view's tilt. Its numbers are copied from `watch/model.ts` and
  `watch/generate.ts` into `art/diving_board.py`: change them there when the
  spring or its view changes. The spring is a ribbon (a wall 8 units high), and
  the tilt shows it as two copies of its curve, one a little above the other,
  joined by a vertical line at each end. The board's near edge becomes the
  ribbon's top edge, the one nearer the viewer, and its far edge (the plank's
  width, going back) becomes the bottom edge (the ribbon's height, going down).
  The plank turns edge-on to the view and opens again: no edge changes sides.
  The thickness under the near edge shrinks to nothing. The ribbon's height and
  the pivot are copied from `springHeights` and the hairspring view
  (`RIBBON_BOTTOM` and `RIBBON_TOP` in the script: 6.1 px below the spring's
  centre line and 6.1 px above it; `watch/generate.test.ts` fails if the heights
  or the pivot change). The curl mixes each segment's angle and length between
  the bent board and the spiral, not each point's position: the free end turns
  round and round, like a stiff strip winding up, with no kink and no crossing.
  (A mix of positions folded and crossed.) Every edge is a cubic curve through
  sample points, not a line of segments, so no corner shows: the curl has 40
  points, within 0.06 px of the spring (`smooth_data` in `art/diving_board.py`).
  The segments grow, late, because the spiral is five times longer than the
  board.
- **Not an oversight: the SVG is sampled** (30 frames a second of a path), from
  the first vibration mode of a fixed-end beam at constant length. The rest
  outline adds samples for the curl only.
- **`art/diving_board.py --check`** fails if the SVG on disk differs.
  `pnpm art:generated` runs it with the `--check` of `watch_design.py` and
  `favicon.py`, and `validate.py` runs that script: a change to the theme or to
  a generator fails until the file is written again.
- **The SVG takes its colours from the theme** through namespaced classes
  ([`stem/docs/illustrations.md`](../../docs/illustrations.md), "The page's
  theme paints the drawing").
- **The watch's still follows the click of its page.** `slide-bottom.vue` reads
  the slide's `$clicks`, not the global nav (a printed page has a nav of its
  own), and the PDF has a page for each click (`pnpm export`).
  `pnpm art:print DECK` compares each page's state, and the paper behind the
  slide, with the live slide's. It runs in Chromium; `--browser firefox` and
  `--browser webkit` (Playwright's WebKit, not Safari itself) pass too, as of
  2026-10-23. Why:
  [`tasks/2026-10-03-narrated-export/`](../../tasks/2026-10-03-narrated-export/PLAN.md),
  "The watches talk: what the still forms need".
- **A printed page draws one still.** A page of one slide (`/N?print=clicks`,
  what `slidev export --format png` and `art:print` open) mounts every slide but
  shows only its own, and `slide-bottom.vue` draws the still of that one only.
  It drew all eight before, and without a GPU a page loaded 2 to 2.5 times
  slower. Each page of the PDF has a nav of its own, so every page still draws
  its still: the PDF's 42 pages of watch slides were pixel-identical before and
  after (2026-10-10).
- **The board is posed in print.** A page that does not run the clock (print,
  export, the overview) sets the SVG's time to the pose of its click
  (`boardPoseTime` in `watch/board.ts`; the posed board is
  `slide-bottom.vue`'s): bent, at the bottom of the swing, at click 1, and half
  way through the curl at click 2 (`CURL_SHOWN`), with the sentence not yet
  edited, and the board covers the still. Half way, not the end: the end is the
  hairspring at rest, the same picture as click 3's. At click 3, after the
  curl's click (`curlsHere`), the pose is the end of the edit: the curled
  outline, the edited sentence, and the still. Print mode never runs the clock,
  so the pose does not drift. `art:print` checks the board too: its classes
  against the live slide's, and its clock against the pose. The check waits for
  loaded and posed layers, and for decoded still images. It captures the live
  curl click before the story ends, then checks the later completed pose. Page
  readiness does not depend on agreement between live and printed states. The
  component's `data-waitfor` makes `slidev export` wait until the SVG is posed.

## Theme colours in private browsing

`watch/palette.ts` resolves each theme colour through computed CSS style. It
uses relative CSS colour syntax to obtain sRGB channels, then converts them to
the renderer's byte values. It rejects invalid and transparent colours.

Do not use canvas pixel reads for this conversion. Safari's fingerprinting
protection can change their colour and alpha values. This can stop the deck
before it draws the first slide. Full validation blocks these reads in each
supported browser engine. `pnpm art:privacy DECK` checks the cover and a paused
voyage in Part 2's local post (`docs/article.md`, "The local posts"). It checks
that the live watch still starts in each engine. See
[browser support](../../docs/talks.md#browser-support) for the requirements and
test limits.

## Theme colours in older browsers

`slidePalette` also copies the theme's `--palette-*` variables to the layers
outside a slide. It takes their names from the page's style sheets
(`declaredRoles`), and their values from the computed style. It does not list
the computed style's properties: Chrome before about version 142 lists no custom
property there, so every figure and slide drew nothing, with an error. The
Android emulator's Chrome 130 found this; Playwright's browsers are too new to
(`../../docs/talks.md`, "Browser support").

## The browser-tab icon

`art/favicon.py` owns the icon. Edit its pixel maps and run the script. It draws
each pixel instead of scaling down the cover. Its `--check` fails if the file on
disk differs. `index.html` links it as `/favicon.ico`. A build puts the deck's
base before that path, because the file is in `public/`, so it loads on GitHub
Pages too. Do not use `%BASE_URL%`: the dev server sends `index.html` without
Vite's changes, so the browser asks for `/%BASE_URL%favicon.ico`. The
headmatter's `favicon: false` stops Slidev's own link: Slidev writes its
`favicon` path without the base.
