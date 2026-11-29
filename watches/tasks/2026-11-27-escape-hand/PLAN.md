# A hand on the escape wheel, and its ghost

**Status:** built (2026-11-27), as click 5 of the Escapement slide,
for review before a commit. The current rules are in
[`docs/watch.md`](../../docs/watch.md), "The hand on the escape wheel".

## Request (2026-11-27)

- Feedback: the Ticks and Turns slide is overkill. But the confusion that it
  addresses is real: "the second hand turns once a minute" puts two units
  in one phrase
  ([`2026-10-13-hand-periods`](../2026-10-13-hand-periods/PLAN.md)).
- Instead, at the end of the Escapement slide, put a second hand on the
  escape wheel, and show that it goes too fast, without waiting 30 s. A
  second hand must turn once a minute; this one turns in half the time.
  Do not mention the other two hands. It also turns the wrong way: gloss
  over that.
- Not a small chapter ring around the hand: (a) it is not a part of the
  watch (the real one is bigger, further away and not centred there); (b)
  it takes observation to see that each tick, one second, moves the hand
  two seconds on the ring; (c) the slide gets busy.

Docs read first: [`docs/watch.md`](../../docs/watch.md) ("The Escapement
slide", "How a slide shows the watch", "The diving board", "The Mainspring
slide"), [`docs/slide-patterns.md`](../../docs/slide-patterns.md),
[`docs/article.md`](../../docs/article.md) ("Write the narration"),
[`stem/docs/illustrations.md`](../../../docs/illustrations.md) (the stroke
ladder, reference marks, "Put the motion in the marks that survive").

## Facts

- The escape wheel has 15 teeth, and turns half a tooth at each beat: 30
  beats a turn, 12° a beat. The watch beats once a second, so the hand
  turns once in 30 s.
- On the Escapement slide the view's scale is about 3.19 (at tilt 20). The
  escape wheel's teeth reach 33 model units, about 105 px. The seconds hand
  is 60 long, 9 wide at its widest.
- The fourth wheel's 16 teeth drive the escape pinion's 8 leaves: the Gears
  slide, next, halves the speed. So the problem leads into its fix.

## How to show "two seconds every second"

1. **A ghost second hand on the same arbor.** It starts under the hand, and
   steps 6° at each tick while the hand steps 12°.
   - Pros: no counting and no wait: the ratio shows from the first tick;
     one centre, so the eye compares two angles in one place; the ghost's
     half speed is the next slide's gear ratio.
   - Cons: the ghost is not a part (but it is a hand, the thing under
     discussion); the audience must be told which is which; new code.
2. **A growing wedge and a seconds counter.** The wedge fills behind the
   hand; at 0:15 it is half the circle.
   - Pros: a pie is a fraction everyone knows; the time is read, not
     inferred.
   - Cons: about 15 s of wait; two new objects; the wedge covers the
     teeth.
3. **Fast-forward with a seconds clock.** The mechanism at about 4×; the
   hand is back where it started as the clock reads 0:30.
   - Pros: the whole turn, and the number 30, shown.
   - Cons: breaks "one tick, one second", which the slide just built;
     spends the later time-lapse's surprise; the time-lapse belongs to the
     barrel's story.
4. **A familiar wall clock beside the watch, in step.**
   - Pros: nobody doubts what its second hand is.
   - Cons: the two hands turn opposite ways, so the direction cannot be
     glossed; two centres are hard to compare; the busiest.
5. **The teeth, in words.** "15 teeth, 2 ticks a tooth: 30 ticks a turn. A
   second hand needs 60."
   - Pros: no new object; it says why.
   - Cons: arithmetic for listeners; it needs the observation of objection
     (b). Better as a spoken line with another option.

Also considered and dropped: a mark where the hand started (a 30 s wait);
the right speed first, then the real one (the audience must remember the
first).

**Ranking: 1, 2, 5, 3, 4.** Option 1 alone shows "twice as fast" at once.
The user chose 1.

## What the ghost looks like

1. **Both edges of the hand, dashed, in muted, unfilled.** The house's
   reference mark (the Hairspring and Mainspring slides' rest shapes); still
   a hand. Risk: the two edges are close, and meet at the tip and the neck.
2. **One dashed line, pivot to tip, in muted.** A single line, as the
   curled hairspring's rest shape is; less like a hand.
3. **A solid hand, translucent.** A faint mark vanishes at the back row
   (illustrations.md); it muddles where it overlaps the hand.
4. **A solid hand in another colour.** The most legible; but nothing says
   "hypothetical", and it needs a colour with a job.

I ranked 2 first, from the hairspring's single line. The user pointed out
that the single line there is about a shallow curl with a real board over
it, and does not apply here, and chose **1, both edges**.

## Decisions (2026-11-27)

- **The hand is shorter than the real seconds hand**: at full size it would
  dwarf the escapement. Two thirds (40), past the teeth (33). It may pass
  over the pallet fork: the user does not mind that it covers it for part
  of a turn.
- **The ghost is the same length as the hand**, and **under it**: the hand
  hides the ghost at the pivot, and the whole ghost until it leaves. The
  alternative, a ghost 15 to 20% longer so that its tip shows from the
  start, was not chosen.
- **No tail on the ghost**: after the hands part, it would be one or two
  dashes.
- **One click** for the hand and the ghost (2026-11-28, the user's choice).
  It was built first as two clicks, the hand and then the ghost, so that the
  speaker could say what the hand is before the ghost comes.
- **The ghost leaves the hand when it has faded in**, so the first step
  that shows it is at full strength. In a screenshot burst, the ghost was
  hidden until about 1.3 s after the click, and then trailed the hand.
  2026-11-28: replaced. The user saw that a tick during the fade carried
  the ghost with the hand, so the ghost did not show where a second hand
  would be. Now both start at 12, and the ghost turns at half speed from
  the click.
- **Dashes**: the rest shapes' 8 px and 6 px at this view; 3 px wide, the
  stroke ladder's workhorse, not the rest shapes' 4 px: the hand's own
  outline is 2 px, and 4 px edges on a hand about 20 px wide would be
  heavier than the hand.
- **The hand points at 12 when it shows** (2026-11-28, the user's choice),
  as a second hand at the start of a minute. It was built first on the
  escape wheel's group, so it showed wherever the teeth were. The key
  `watchGhost` became `watchEscapeHand`, because it now sets the hand too.
  The ghost starts at 12 with it, and turns at half its speed from the
  click: no wait for the fade.
- The Ticks and Turns slide stays until the user decides. 2026-11-29: the
  user removed it; the Gears slide now follows the Escapement slide.

## How to say "second" and "minute" (2026-11-28)

The ghost shows that the hand turns twice too fast. The confusion of
[`2026-10-13-hand-periods`](../2026-10-13-hand-periods/PLAN.md) is in the
words: a hand is named for what it counts, not for how long a turn takes.
What is new: it now lands at the last click of a busy slide (title,
subtitle, three callouts, "tick" and "tock", the history line).

1. **A key to the ghost**: a small dashed copy beside one label, "a tick a
   second, a turn a minute". Both units in writing, each with its job; it
   says which hand is which; no leader to a moving part. Cons: more text,
   unless the callouts go; a new pattern.
2. **Spoken only.** Nothing to build; the ghost shows it. But the talk was
   spoken when people were confused, and nothing stays on the screen.
3. **The Gears slide's last line reworded.** At the real seconds hand, but
   one slide after the moment.
4. **A callout with a leader to the ghost.** The house's way, but the ghost
   turns about 90° in 15 s; a leader to the hub means both hands.
5. **Two callouts, one a hand.** Five callouts; two moving targets; names
   the wheel's hand, which invites "why does it go the wrong way?"
6. **A seconds counter.** The counting and the wait that the ghost avoids.

Ranking: 1, 2, 3, 4, 5, 6. Add-ons for any: fade the three callouts out at
click 5; ask the audience first. **The user chose 1**, with the callouts'
fade. The label is a placeholder: its words are the user's to write.
- The narration and the speaker notes for the click are the user's to
  write. The slide has its `[click]` marker only, and the article no
  figure for them (`[nofigure]`).
