# Plan: the escapement's contacts, so that energy flows as the article says

Started 2026-12-02; the results are at the end. The request is in
`instructions.md`.
The code before this task is commit `56eda00b`. `inputs/design.json` is its
`watch/design.json`.

## The request, in short

The article now says how the energy flows: the escape wheel pushes the pallet
fork, and the fork pushes the impulse jewel and so the balance. The aside "How
does the pallet fork push the jewel?" in `slides.md` gives the order: the jewel
strikes one side of the notch, then the tooth pushes the stone, the fork swings
faster than the jewel, and the other side of the notch pushes the jewel. Make
the animation show this, correctly, at any speed. Give the escape wheel's teeth
clubs ("fingernails"). Make the pallet stones separate shapes, in the ink of
the impulse jewel, so that one change can give both another ink of the palette.

## Decisions and limits

The user's answers, 2026-12-02:

- **Exposition over accuracy,** as in many places in the talk. The motion
  shows the energy flow correctly. It does not have to be a real lever's
  numbers.
- **The fork keeps its ±9° bank,** about twice a real lever's.
- **The jewel and the stones use the subject ink,** the jewel's ink now (a
  dark navy blue in Ledger). Other inks are a later step.
- **At the talk's speed it must look as good and as simple as now.** A window
  is 107 ms: about 6 frames at 60 Hz, 13 at 120 Hz. Phases shorter than a frame
  show in no frame, and that is correct. No part may twitch or turn back for
  one frame.
- **No new load on phones.** No solver runs on the reader's device, and the
  work per frame does not grow (see "Where B's solver runs").
- **No draw: try without it** (the user, 2026-12-02: it would cost more than
  it is worth). In a real lever escapement the locking face is undercut, so
  the tooth pulls the stone in and holds the fork on its bank. To unlock, the
  jewel must pull the stone out against this, so the escape wheel turns back a
  little. Every modern lever watch does this. The mainspring keeps each mesh
  in contact, so the whole train turns back with the escape wheel, less at
  each mesh by its ratio: here half as much at the fourth wheel, and nothing
  that shows at the hands. Here it would add a twitch backward, at 1× in one
  frame, that nothing in the talk explains, and at 50× a slow creep backward
  of about 1.5° (an estimate) that needs an explanation. With no draw, the
  wheel stands still while it unlocks, which looks right at every speed. The
  model holds the fork at its bank, so the picture does not need draw for
  that. If the result looks wrong, the fallback is draw with its turn back
  taken up by play in the mesh of the escape pinion and the fourth wheel, so
  that only the escape wheel turns back. That is not physical (the mainspring
  closes that play), but the Escapement slide does not show the pinion. It
  costs an allowance in `watch/teeth.test.ts`, which now fails on a gap on the
  driving side.

## What the model does now: the evidence

`tools/contact_check.py` puts the wheel, the fork and the jewel where
`watch/model.ts` puts them, at 41 moments of a tick window. It prints each
pair's overlap and gap (`evidence/contact_check.txt`). The window is 107 ms of
mechanism time.

- **The wheel never pushes the fork.** The wheel turns in the second half of
  the window (`timing.unlock` = 0.5). All that time the nearest tooth is up to
  3.2 px from the fork. The tooth and the stone touch only at the two locks.
- **The fork drives itself.** The fork turns linearly from −9° to +9°. The
  jewel can turn it only about ±6.4° (the jewel's angle seen from the fork's
  pivot at ±25° of swing). So at each end of the window the jewel is inside the
  notch's wall, by up to 2.74 px² (the first and last 13 ms). In the middle it
  floats, up to 1.62 px from both walls: no side of the notch touches it.

So the picture shows none of the three pushes. At the speed of the talk, a
window is a snap, and nobody can see this. The next section says where the
picture is slower.

## Why "correct at any speed" is the right standard

The user asked for 100× slower. Three things already show the escapement
slower than 1×, or stopped:

- **The hand rocks the fork** on the Escapement slide (clicks 3 to 5) in
  `ROCK_SECONDS` (0.6 s), eased. That is a window at about 5.6× slower on
  average, and slower near each end. The 3.2 px gap between tooth and stone
  shows now, at each rock. At the Escapement slide's zoom it is larger (the
  first step measures the zoom).
- **A paused article figure keeps its last picture** (`docs/article.md`). A
  reader can stop it inside a window.
- **Print and stills** take one moment.

At 100× a window takes 10.7 s. So the standard is: **every frame is a moment
that a real escapement could have.** Then any speed is correct, and so is any
still frame.

## The physics of one tick

A Swiss lever's tick, as the model must show it. The force goes along the
contact that the third column gives. Each name is the phase's usual name in
horology.

| Phase              | What pushes what                                                              | Contacts                                                     |
| ------------------ | ----------------------------------------------------------------------------- | ------------------------------------------------------------ |
| Free swing         | nothing; the fork stands on its bank                                          | tooth on the locking face of a stone                         |
| Unlocking          | jewel → fork; the stone slides out along the tooth                            | jewel on the notch's leading wall; tooth on the locking face |
| Impulse            | wheel → stone → fork → jewel; the fork gets ahead and crosses the notch's gap | tooth tip, then its club, on the stone's impulse face        |
| Drop               | the wheel turns free                                                          | none                                                         |
| Lock (the tick)    | the next tooth lands on the other stone                                       | tooth on the other stone's locking face                      |
| Run to bank        | the fork turns on to its bank, and leaves the jewel; the wheel stands         | tooth on the locking face                                    |

A real lever also has draw in the free swing and the run to bank. This plan
leaves it out ("Decisions and limits").

Two details make the push visible:

- **The jewel crosses the notch.** In unlocking it touches the leading wall.
  In the impulse the fork turns faster, and the trailing wall catches up with
  it. That is the aside's sentence, in the picture.
- **The club.** The tooth's tip slides across the stone's impulse face, then
  the club's own face slides across the stone's corner. The club also makes
  the tooth read as an escape tooth, not a gear tooth.

**Not shown: the balance's change of speed.** The balance stays a cosine
(`balanceAngle`). In a real watch the impulse only replaces what friction
takes, so the swing does not change from one beat to the next. The contacts
show the energy flow; the swing does not need to.

## Options for the motion

**A. Re-tune the keyframes.** Keep the time keyframes (`forkFlips`,
`stepper`), and add keyframes per phase, with times tuned until the overlaps
are small.

- For: the least code; the model stays as it is.
- Against: contact holds only at the keyframes. Between them, linear moves of
  a turning wheel and a turning fork leave gaps or overlaps. At 100× each gap
  shows. Each change to a shape needs a new tuning by hand.

**B. Contact kinematics from the geometry.** In each window, the fork's angle
is a function of the balance's angle (the jewel on the notch's wall), and the
wheel's angle is a function of the fork's angle (the tooth on the stone). A
solver finds each one from the outlines, at fine steps, before the first frame.
The results go into keyframe tables, so `angleAt` and the rest of the model do
not change.

- For: every frame is a real moment, at any speed (the standard above). A
  change to a shape changes the motion with it, with no tuning. The hand's
  rocks get the same correct contacts: the hand moves the mechanism's time
  through the window, as now, and the tables do the rest. The one clock stays.
- Against: a solver, and its tests. The window's start, the strike's time and
  the unlock fraction come from the geometry, not from `pinArc` and `unlock`.
  Many users of those (below) change.

**C. A dynamics simulation.** Masses, the mainspring's torque, collisions,
stepped in time.

- Against: the time of a frame then depends on the frames before it. Navigation
  needs a pose for any time at once (a jump, a still, a step back). It also
  adds numbers that no one can see (masses, friction).

**Ranked: B, A, C.** B is the only one that meets the standard. A fails it
between keyframes. C fails navigation.

**Where B's solver runs.** Three options:

1. **TypeScript, when the watch loads,** from `design.json` and the outlines
   that `watch/shapes.ts` draws. Cost: two windows, about 200 steps each, each
   a bisection on two outlines. Not measured; a few ms on a laptop, and some
   times more on a phone, at each load of the deck and of each article page.
2. **Python, in `art/validate_watch_design.py`,** written into `design.json`.
   No cost at load, but it uses the Python copy of the tooth's outline. A
   TypeScript test must then check the table against `shapes.ts`.
3. **A TypeScript generator that writes a file,** for example
   `watch/escapement.ts --check` writing `watch/escapement.json`, from
   `design.json` and `watch/shapes.ts`. `pnpm art:generated` runs its
   `--check`, as it runs those of `art/watch_design.py` and
   `art/diving_board.py`, so a change to a shape fails validation until the
   file is written again.

Chosen: 3. No solver runs on a phone, and the contacts are solved on the
outlines that show. Ranked 3, 2, 1: 2 solves on a copy of the outline; 1 puts
the solver's cost on every load.

**Small tables.** The generator keeps a table's points only where the motion
leaves a straight line by more than a set tolerance (for example 0.05 px at the
tooth). Then each window has tens of keyframes, not hundreds. `angleAt` scans
its keyframes from the start at each call; if the tables grow, make it a binary
search. The work per frame then stays as it is now.

## The shapes

- **The club tooth.** A slender stem that leans forward, and a club at its end.
  The club's top is its impulse face. With no draw, the locking face lies on
  the circle that the stone's locking corner moves on, about the fork's pivot,
  so the stone slides out and the wheel stands still. The tooth now is a wedge
  with a 2 px step at its top (`escapeOutline`). For the look, use a real Swiss
  club tooth (Bartosz Ciechanowski's page, which the article links, or
  Daniels, _Watchmaking_), then simplify it until it reads at the smallest
  scale (below).
- **The stones are their own solids,** in the "pallet fork" piece, so they show,
  dim and flash with the fork. Each sits in a slot in its arm, so the arm's
  outline goes round it, and the two solids do not overlap: coplanar faces
  would fight in depth. Each has a locking face, an impulse face, and the part
  that the arm holds. Same heights as now (`PALLET_STEP`).
- **Legibility.** Lines are 2–2.5 px at every zoom. A club or a slot that is
  smaller than about two line widths fills with ink at a small scale. Check the
  smallest scale at which the escape wheel shows (the Gear Train slide's click 1
  is 0.8; check the cover and the Whole Watch slide too) with the stills and
  `../docs/legibility.md`.
- **The fork's angle.** Its bank is ±9°, about twice a real lever's. Keep it:
  the audience must see the rock, and the slide's callouts and tests use it.
  The jewel must then drive more of the fork's turn than it can now (±6.4°).
  The numbers to tune together are the bank, `pinArc`, `impulsePinRadius`, the
  fork's length to the notch, the notch's play, the lock depth, and the
  stones' and the club's faces. `pinArc` (25°, a lift of 50°) is real:
  change it last.

## The ink of the jewel and the stones

Now the impulse jewel uses `subjectFill` (`INKS.subject`, a dark navy blue in
Ledger, `#143c6b`, an example). Add one paint role, `jewel`, used by the
impulse jewel and both stones, set from one constant that names an ink of
`INKS`. Now it names `subject`, so nothing changes in colour.

- **"The ink" is the subject,** the user confirmed: not the palette's role
  named `ink` (`--palette-ink`, a near-black brown in Ledger).
- **Another ink later** is then a change of one constant to any ink of `INKS`.
  An ink of the palette that `INKS` does not have (the accent, for example)
  also needs an entry in `INK_VARIABLES` (`watch/palette.ts`) and the steps in
  `../../docs/theme.md`, "Adding a colour".
- **The flash** gives the jewel's solid fill `second`, not `secondWash`
  (`docs/watch.md`, the Whole Watch slide). The stones take the same rule from
  the role.
- **Dark palettes** invert the subject: the jewel and the stones follow the
  role, as the jewel does now.

## Steps

1. **Tools.** Port `contact_check.py` to TypeScript on the live code, as a test
   that asserts each phase's contacts (below). Add a slow-motion speed to the
   explorer (`watch/explorer/`), for example 1/10 and 1/100, so that the user
   can see it. The deck gets no slow speed. Measure the Escapement slide's
   zoom.
2. **Shapes.** The club tooth (`escapeOutline`, and the Python copy in
   `art/watch_design.py`), the stones as solids with slotted arms
   (`pallet_stone`, `fork_outline`, `forkSolids`), and the `jewel` role.
   Stills at every scale that shows the escape wheel.
3. **Geometry.** Tune the numbers of "The fork's angle" until each phase
   exists, with a drop and a notch play that show at the Escapement slide's
   zoom. Add the checks to `art/validate_watch_design.py`.
4. **Motion.** The generator, its small tables, and its `--check` in
   `pnpm art:generated`. The tables replace `forkFlips`, the fork-and-train
   part of `stepper`, `tickWindows` and `timing.unlock`. A strike
   (`strikesBetween`) is at the lock, no longer at the window's end.
5. **The users of the motion.** The free spin's stop (`TrainClock`: "until the
   next tooth reaches the pallet"), the hand's rocks (`BalanceClock`, BY HAND),
   the escape hand (`escapeHandBeats`), "tick" and "tock" (`toothDrops`, `stoneStrikes`), the pallet's
   leader (`palletAim`, the corners A and B of the fork's lower arm), the jewel's
   leader (it ends in the notch), the at-rest outlines (`watch/at-rest.ts`), and
   the tests that use them (`deck.test.ts`, `generate.test.ts`,
   `train.test.ts`, `escape-hand.test.ts`, `callouts.test.ts`, the pixel
   regression).
6. **Docs.** `docs/watch.md`: "The teeth", "Oscillator geometry and framing",
   "Tick and tock", "The fork, rocked by hand", the flash's list, the timing's
   keys, and this task in its list of tasks. A dated line in
   `../2026-09-29-geometry-problems/PLAN.md`: it decided the stones in the fork's
   outline and `unlock` = 0.5.
7. **The talk's speed.** Write the frames of a few windows at 60 Hz and at
   120 Hz, before and after, at 1×, on the Escapement slide and on a rock.
   Compare them: the step of the wheel and the rock of the fork read as before,
   and no part turns back or jumps for one frame. Measure the frame time on the
   Escapement slide before and after; it must not grow.
8. **Validation.** Full validation and `--print` in `watches/`. Re-measure what
   `docs/measurements.md` gives for the Escapement slide if its picture changes.

## What the checks must show

At 1 ms of mechanism time through each of the two windows, and through a rock:

- No overlap beyond a flush contact (0.2 px² in `contact_check.py`).
- Unlocking: the jewel touches the notch's leading wall, and the tooth touches
  the locking face.
- Impulse: the tooth or its club touches the stone's impulse face, and the
  jewel touches the notch's trailing wall once the fork has crossed the play.
- Drop: the tooth touches nothing.
- Lock and run to bank: the tooth touches the other stone's locking face, and
  the fork ends on its bank.
- The escape wheel never turns back.
- Over each period, each wheel of the train turns its same step, so the hands
  keep time.

## Results, 2026-12-02

Option B, as planned, with no draw. The project's doc is `docs/watch.md`,
"The escapement's contacts".

- **The shapes.** Club teeth (`CLUB_TOOTH`: rise 2.5 px, heel 0.2 of a pitch,
  an undercut back). Stones of their own, in the subject ink (`JEWEL_INK`),
  each in a cup in its arm. The locking face is an arc about the pivot only
  where the tooth's corner slides on it (`STONE.lock` + 1 px), then straight:
  the stone looks like a straight bar. The let-off corner is `lift` (2.3 px)
  deeper than the locking corner. Without that, the impulse face sloped the
  wrong way, as in the old outline, and the tooth never pushed the fork.
- **Each arm is solid up to its cup's mouth.** With the arm joined only at
  the cup's far end, a notch behind the cup left a thin neck that looked as if
  it could snap (the user). Now the arm's inner edge runs straight to the
  mouth. The motion did not change.
- **The code review's fixes.** The cup's mouth is now on the line of the
  stone's straight back (before, the entry stone went 0.19 px into the fork
  at the mouth, and the exit stone stood 0.25 px clear). A back that followed
  the face's arc also fitted, but its free end curved: the stone looked
  bent. The layout's fork clearance measures the stones too: the
  tightest is 10.5 px, to the fourth wheel (the outline alone gave 11.6 px).
  `escapement.json` is format 2: the fork's turn as a fraction from bank to
  bank, so the banks are only in `design.json`, and no stored start or end.
  `simplify` keeps the strike and the fork's arrival at its bank. While a
  hand holds the fork, the balance is where the running watch has it: at
  angle 0, its jewel showed inside the fork for most of click 6's turn.
- **The cleanup pass.** The fork's shapes come from one function
  (`forkShapes`); the rules for each tick window (its start bank, its
  middle, its landing stone) are in `watch/design.ts`. The solver keeps the
  wheel's tries at one fork angle: its time went from 4.7 s (it had grown
  with the review's fixes) to 3.3 s, with the same file. Then its
  bisections stop at 0.0001° in place of 0.000001°: 2.5 s. The tables
  changed by one step of the solve at most (0.1 ms; the fork 0.0065°, the
  wheel 0.05°); they are simplified to 0.01° anyway.
- **The pallet's aim** is now a point that the design gives (`pallet_aim`:
  3 px above the middle of the lower arm's bottom edge), not one found from
  the outline's corners, which needed a fix each time the outline changed.
  The leader's end moved 0.2 slide px; the aim is 1.1 and 1.4 px inside the
  arm at the two banks.
- **The frame time on a phone** (headless Chromium as a Pixel 7, the CPU
  slowed 4 times; JS per frame on the Escapement slide, median / 95th
  percentile / most, ms, two runs each). The swing at click 7: 5.8 / 6.5 /
  7.7 before, 5.9–6.0 / 6.5–6.7 / 8.6–9.9 after: the cost is the
  hairspring, as before. The rocks at clicks 3 to 5: 0.5 / 1.0 / 1.4 before,
  0.5 / 1.0–1.1 / 11–12 after: one frame of each rock draws the hidden
  hairspring once, where the balance moves on. A first version, with the
  hidden balance swinging through each rock, cost 6.3 ms at the 95th
  percentile; so a rock now holds it (`away` in `watch/model.ts`). Click 6:
  0.7 / 1.5 before, 0.9–1.1 / 6.2–6.7 after, as the balance now swings in.
- **The undercut back is needed.** With a straight back, the entry stone's
  let-off corner hit the back of the tooth before the locked one, during the
  unlock.
- **The solve.** `art/escapement-motion.ts` (copy in `tools/`). Each tick has
  every phase: unlock with the wheel still, impulse with the tooth on the
  stone (gap 0.01 px or less), the fork across the notch's play at 400°/s, a
  drop of about 1.6° to 2°, the lock, and the run to the bank. Tick 0 (example,
  `evidence/escapement.json`): start 440.1 ms, strike 546.2 ms, end 559.9 ms;
  13 fork keyframes and 20 train keyframes. The file is 1.9 KB.
- **The time.** The solve took 8 s at first, 2.9 s after two speed-ups that
  give the same file: a box test in the edge grid, and one contact test of the
  jewel at the bank between ticks in place of its bounds. `pnpm art:generated`
  went from 2.3 s to 5.3 s; validation runs it in parallel with the build.
- **The rest pose moved** from the fork's centre line to where the running
  fork is as the balance passes its centre: about 1.5° off the line, with the
  jewel in the notch. So the rest is a pose of the running watch, and the
  swing at click 7 starts from it.
- **The pallet's leader** (`palletAim`) keeps its rule. The fork's lowest
  corner is now the cup's, and the arm swings further than it is wide, so the
  aim is raised to 1 px inside the arm's bottom at both banks.
- **Explorer:** slow motion at 1/10× and 1/100× (`SLOW_SPEED_UPS`). The lapse
  clock takes any speed-up above 0; the deck's frontmatter still needs 1 or
  more.

**Evidence** (in `evidence/`). The PNGs were made before the code review's
fixes (the cup's mouth, the balance held by hand, `escapement.json` format
2); the two JSON files are from after them.

**To run the tools again.** The Python tools in `tools/` run from `watches/`
as their docstrings say. The TypeScript tools are copies of `art/`: their
imports (`../watch/`, `../webgl/`, `./probe.ts`) work only from `art/`, in a
checkout of the commit that added this task, where `art/` holds the same
files. From the repository's root, with COMMIT that commit:

```bash
git worktree add /tmp/escapement-contacts COMMIT
cd /tmp/escapement-contacts && pnpm install
cd watches && pnpm install && uv sync
cp tasks/2026-12-02-escapement-contacts/tools/*.ts art/   # the same files
node art/escapement-motion.ts --check
node art/escapement-frames.ts /tmp/tick0 --window 0 --frames 12 --scale 9
```

Then remove the worktree (`git worktree remove /tmp/escapement-contacts`).

- `tick0-scale9.png`: 12 frames of tick 0, at 9 times the cover's size.
- `exit-stone-80x.png`, `entry-stone-80x.png`: each stone's locking corner at
  80 times the cover's size, through tick 0. The tooth's corner slides along
  the exit stone's face and leaves at its let-off corner; a tooth lands on the
  entry stone's face. No part covers another.
- `tick0-60hz.png`: tick 0 at 60 Hz and 1×, at 4 times the cover's size: the
  fork's rock in 8 frames, the wheel's step in about 3.
- `escapement.json`, `design-after.json`: the tables and the design.
- `art/escapement-motion.test.ts` plays the model's motion: no overlap beyond
  0.05 px, the train only forward, the contacts of each phase, and only the
  jewel or a tooth moves the fork.

