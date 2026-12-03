# Plan: a backup slide on how energy flows through the escapement

Started 2026-12-03. The request is in `instructions.md`. The code before this
task is commit `7c4245e5`.

## The request, in short

A backup slide, after the closing slide, for questions: a close-up of the
pallet fork with both its ends, the stones and the notch. Each click plays one
phase of a tick in slow motion (about 50×) and stops. Arrows show what pushes
what, and how that changes: first the stone holds the wheel back, then the
wheel pushes the stone. After the last click, the tick runs on its own at 50×,
with the balance's free swing cut out by a quick fade.

In the same work, three changes to the escapement's shapes:

- **Lean the teeth** to the textbook 24°, so that a locked tooth's front opens
  from the stone in a clear V. Now the V is 6.6° to 9.7°, and it looks like a
  mistake (`evidence/lock-angles-before.txt`,
  `evidence/exit-lock-before-scale20.png`).
- **Draw, at 12°.** This reverses a decision of
  [`2026-12-02-escapement-contacts`](../2026-12-02-escapement-contacts/PLAN.md)
  ("No draw: try without it").
- **Banking pins,** for the fork to rest against, on the backup slide.

## Decisions (the user, 2026-12-03)

- A backup slide after the closing slide, not in the talk's flow.
- Clicks, each a phase in slow motion, then the continuous run. Not a loop
  alone (its arrows would change every 1 to 3 s, with no pause), and not still
  poses (they hide what moves).
- An arrow at each contact, at right angles to the face it pushes, with a
  thin dashed line that continues the push: at the lock, past the fork's
  pivot on the bank's side; in the impulse, well past it.
- Teeth leaned 24°. Draw 12°, with the whole train recoiling, as in a real
  watch. Banking pins. Later the same day: the ETA 6497's teeth have prong
  clubs, "so you don't need to curve the teeth". The teeth are now a straight
  stem with a prong club that leans 30° (see Results).
- "Nobody will notice or care about a 3 degree difference": the textbook
  numbers are a reference, not a target.

## How a lock works, and why draw

The answers to the user's questions, for the slide's arrows.

- **A push between two smooth parts is at right angles to the face.** The
  face's direction decides whether the push turns the fork.
- **Without draw** the locking face is an arc about the fork's pivot. The
  push points at the pivot, has no leverage, and the pivot takes it. The
  wheel stands still while the stone slides out (unlocking). The fork stays
  on its bank only because the model holds it.
- **With draw** the face is tilted 12° from that arc. The push misses the
  pivot by about 5 to 6 px, on the side that turns the fork toward its bank,
  so it holds the fork against its banking pin. Unlocking must pull the stone
  out against the push: the jewel does a little work, and the wheel turns
  back by about 1° (estimate, `tools/draw_estimate.py`,
  `evidence/draw-estimate.txt`). After a lock, as the fork runs to its bank,
  the wheel creeps forward by about the same. No other phase changes.
- **Draw needs the recoil.** If the tooth's push turns the fork toward its
  bank, turning the fork away from its bank must push the tooth back. With
  rigid parts, draw without recoil is impossible.
- **The recoil goes through the whole train.** The mainspring keeps each
  driving tooth against its leaf, so the play of a mesh is on the tooth's
  other side. A pinion that turns back pushes into the wheel that drives it,
  not into the play. Here the fourth wheel, with the seconds hand, turns back
  by half the escape wheel's recoil, about 0.5° (the ratio is 2). Drawing a
  gap on the driving side to absorb it is not physical, would show on the
  Gears and Gear Train slides, and `watch/teeth.test.ts` fails on it.
- **Contact is a corner on a face.** A locked tooth rests with its tip on the
  stone's locking face, as in a real lever: "only rests with its point on the
  locking face of the pallet" (_Watch and Clock Escapements_, 1904). Two flat
  faces that turn about different centres can lie flush at one instant only.

## Ours against a real Swiss lever

| | Textbook (ETA 6497 where it is known) | Before this task | After |
| --- | --- | --- | --- |
| Escape wheel teeth | 15 | 15 | 15 |
| Wheel turn per beat | 12° | 12° | 12° |
| Tooth front, lean from the radius | 24° | 11.5° | 24° |
| Draw | 12° (11° to 15°) | 0° | 12° |
| Fork, bank to bank | about 10° | 18° | 18° |
| Lock, in fork degrees | 1.5° | 5.0° to 5.8° | measured below |
| Drop, in wheel degrees | 1.5° | 1.6° to 2° | measured below |
| Lift angle of the balance | 44° (ETA 6497) | 50° | 50° |
| Beats | 5 a second | 1 a second | 1 a second |

The fork's travel, the lock and the beat are exaggerated on purpose, so that
the audience sees the rock (the earlier task's decisions).

Sources: ETA's technical communication for the 6497-1 and 6497-2 (lift angle
44°); _Watch and Clock Escapements_ (Keystone, 1904; the NAWCC copy): tooth
face "at an angle of twenty-four degrees to a radial line", locking face at
"twelve degrees ... a safe 'draw'", drop "one and one-half degrees"; a
transcription of its club-tooth chapter (watchandclockescapements.blogspot.com,
2010): "ten degrees fork action", "one and a half degrees to lock"; Wikipedia,
"Lever escapement": draw "typically about 11-15 degrees to the radial" (no
source given there).

## Options

### The motion on the slide

A tick at 50×: unlock 2.4 s, impulse 2.7 s, drop 0.17 s, run to the bank
0.7 s; and 44 s of free swing to the next tick (from `watch/escapement.json`
before this task: unlock 48 ms, impulse about 54 ms, drop 3.4 ms, run 14 ms,
880 ms between ticks).

- **A. A click per phase, played at 50×, then a stop** (chosen). The speaker
  sets the pace, and the arrows change only while the parts stand. Each click
  is one printed page and one article figure.
- **B. A loop at 50×, the free swing cut out.** Alive, but the arrows change
  every 1 to 3 s, and nothing waits for the speaker. Kept as the last click.
- **C. Still poses.** The least work, but nothing shows what moves.

Ranked A, B, C. The user chose A, with B as the last click.

### A step back

The navigation rules let the mechanism's time go only forward
(`../../docs/navigation.md`, "Physical process").

- **Cut to the earlier click's pose** (chosen). The Mainspring slide does the
  same, for the same reason: playing the mechanism backward would turn the
  wheel back for no cause.
- Play forward to the earlier phase of the next tick. At 50× that is up to a
  minute of motion.
- Play the motion backward. It shows a physics that the slide does not mean.

### The arrows

- **An overlay in the watch's layer** (chosen): an SVG above the canvas,
  placed with the renderer's own camera, as the callouts and "tick" and
  "tock" are (`watch/callouts.ts`, `components/TickTock.vue`). At a stop the
  pose is fixed, so each arrow is computed once from the solved pose: the
  contact point, and the normal of the face that it touches.
- Meshes in the scene. They would tilt with the drawing, but each pose needs
  pieces of its own, and an arrow is a mark on the drawing, not a part of it.

In the continuous run the overlay shows no arrows: the arrows are for the
stops, where the speaker explains them.

### The recoil

- **The whole train turns back, by less at each mesh** (chosen): physical, and
  it needs no change to the teeth's meshes.
- The escape pinion turns back into a gap on the driving side. Not physical,
  visible on two slides, and it fails `watch/teeth.test.ts`.

## Steps

1. **The tooth.** Lean the tooth's front to 24° (`CLUB_TOOTH` in
   `art/watch_design.py`, read by `escapeOutline` in `watch/shapes.ts`). Keep
   the stem thick enough to read at the smallest scale that shows the escape
   wheel.
2. **The stones.** Each locking face straight, through the locked tooth's
   corner at the bank, tilted 12° from the arc about the pivot, the way that
   holds the fork on that bank (`pallet_stone`).
3. **The banking pins.** Two pins, where the lever's side rests at each bank,
   as a piece that only a slide that names it shows (`inAll: false`).
4. **The solve.** The wheel turns back when the stone pushes it, and creeps
   forward as the fork runs to its bank (`art/escapement-motion.ts`). The
   model, the tables' checks and the tests accept a train that turns back
   during an unlock, by at most the recoil (`watch/escapement.ts`,
   `art/escapement-motion.test.ts`, `watch/train.test.ts`). The tables also
   give each phase's times, for the slide's stops.
5. **The other slides.** Measure the recoil on the Escapement slide (its
   rocks, and the escape hand at click 8), in slide px. Stills at every scale
   that shows the escape wheel; the pixel regression.
6. **The slide.** Its view (the fork's close-up, the whole slide), its stops
   and the continuous run (a new watch key), the arrows' overlay, and the
   callouts. `articleHidden: true`. Every layer's duties (`docs/watch.md`, "A
   new layer").
7. **Docs.** `docs/watch.md` ("The escapement's contacts" loses "there is no
   draw"; the new slide, key, piece and layer), a dated line in the earlier
   task's README for its reversed decision.
8. **Validation.** Full validation and `--print` in `watches/`.

## Results

### The escapement's shapes

- **The teeth:** a straight stem, with a prong club that leans 30°
  (`CLUB_TOOTH` in `art/watch_design.py`). At 24° with 12° of draw, the V
  between a locked tooth's front and the stone was only 10.1° and 7.1°; at
  30° it is 16.1° at the exit stone and 13.1° at the entry stone
  (`evidence/lock-v-prong30-draw12.txt`,
  `evidence/exit-lock-prong30-draw12-scale20.png`).
- **The draw:** 12°. A locked tooth's push misses the fork's pivot by 5.18
  and 5.95 watch px, on the side that holds the fork on its banking pin.
- **The recoil:** the escape wheel turns back 0.74° and 1.17° in the two
  unlocks. On the Escapement slide that is 2.15 slide px at a tooth's tip and
  2.60 at the escape hand's tip (`evidence/recoil-on-slides.txt`).
- **The phases** of tick 0, from the solve (`watch/escapement.json`): the
  window from 440.1 ms, the impulse from 487.5 ms, the drop from 545.5 ms,
  the strike at 550.1 ms, the bank at 559.9 ms.

### The slide

- **The stops** are the middle of each phase, so that each contact holds
  there; `locked` 15 ms before the window and `landed` 5 ms after it
  (`stopTime` in `watch/escapement.ts`).
- **A step back cuts** to the same stop one period later, where the fork and
  the balance stand as at the earlier click and the wheel is one tooth on. So
  the time still only goes forward, and the picture is the earlier click's.
- **The run plays the free swing at full speed**, in place of the fade in
  the request (the user's "e.g."). A fade would hide the balance, where the
  energy goes, and cut the motion. The first build played the free swing at
  twice the watch's speed; the user chose the watch's own speed (2026-12-03).
- **The speed eases evenly in its logarithm, over 1 s of the screen.** The
  first ramp mixed the speed linearly over 0.06 s of the mechanism's time.
  The user saw that 50× to 40× slower barely changed and 2× to 1× halved the
  speed: the eye sees a speed as a ratio. Mixed in the logarithm, but still
  over the mechanism's time, 50× to 25× slower took 0.56 s of the screen and
  25× to 1× 0.29 s: the slow end of a span of mechanism time lasts longest.
  Now the table is built in the screen's time, with the Whole Watch slide's
  ease (`speedUpAt`). The rule is in `../../docs/navigation.md`, "A change of
  speed", so that the next change of speed finds it. A period of 2 s takes
  20.2 s on the screen (`tools/run-period.ts`).
- **A time scale, as on the Whole Watch slide:** "50× slower" at each stop and
  in each tick, through "1×" in the free swing. "0.02×" reads poorly. The
  run's caption went: the time scale says it.
- **In the article, an appendix of Part 1** (`articleAppendix: 1`), at the end
  of Part 1's page, headed "Appendix: Energy Through the Escapement". The
  arrows show in its figures (`in-figure`), and the captions do not: the
  narration, the user's to write, takes their place.
- **The arrows are on the slide** (`components/PushArrows.vue`), not in the
  watch's layer: the watch stands still at a stop, so the arrows need only
  the slide's projection, as the Escapement slide's callouts do. The slide
  names its pushes in its frontmatter; `watch/pushes.ts` finds each contact,
  and fails if the parts do not touch at the stop.
- **The arrow's tip is at the contact,** its shaft on the part that pushes.
  The first build put the tail at the contact. At the lock, the push on the
  tooth points away from the wheel's body, so that arrow ran across the
  tooth's thin prong onto the fork, and seemed to push the fork
  (screenshot not kept). The stone is thin too, so the shaft still runs a
  little past it; it reads better.
- **A dashed line only for a push between a tooth and a stone.** For the
  jewel and the pins, the line was a short stub that said nothing.
- **The view is the named view `energy`.** A fitted view of the fork framed
  the whole circle that the fork could sweep, and the fork took a third of
  the slide's width (screenshot not kept). The named view fits the fork's
  outline at both banks, and the jewel, under the title and above the
  caption.
- **Screenshots,** Chromium, at each click and 1.5 s and 4 s into the run:
  `evidence/energy-slide-click*-chromium.png` (`tools/energy-shots.ts`).
