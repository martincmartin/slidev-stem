# The pallet fork, rocked by hand, on the Escapement slide

2026-12-02: [`2026-12-02-escapement-contacts`](../2026-12-02-escapement-contacts/PLAN.md)
moved the rest pose from the fork's centre line to where the running fork is
as the balance passes its centre (`BalanceClock.windowAfter`): with the solved
tick, that is about 1.5° from the centre line.

2026-12-02: the same task changed what the balance does while the hand
holds the fork. Its angle was 0, so at click 6 its jewel showed inside the
fork while the fork turned from its bank. Now its angle is the running
watch's at the mechanism's time: it fades in as it swings to its centre, its
jewel pushing the fork to rest. `watch/deck.test.ts` still keeps the balance
away at a held click.

## The request

On the Escapement slide, after the escape wheel spins alone, show the pallet
fork alone with the wheel. The fork stops the wheel. Then, at each of three
clicks, the fork rocks once, and one tooth escapes. The balance stays away.
At the next click, the balance fades in at rest while the fork turns to its
middle position, for "Jewel strikes pallet". "Tick" and "tock" wait for the
balance's swing, as now. The article gets a "Rock the fork" button in place of
a figure for each rock, and its narration is rearranged, with no new words.

The talk's reasoning (the user's, 2026-11-30): the speaker's click plays the
balance. The audience sees one cause and effect (a rock, a tooth) before it
needs to know what rocks the fork in a watch; the balance's return answers
that.

## The clicks

| Click | Before | After |
| ----- | ------ | ----- |
| 0 | the escapement runs | the same |
| 1 | the wheel spins alone | the same |
| 2 | the fork and the balance fade in; the pallet stops the wheel | the fork fades in alone and stops the wheel; it holds still |
| 3 | the balance rests; "Jewel strikes pallet" | the fork rocks once |
| 4 | the balance swings; tick, tock | the fork rocks once |
| 5 | the hand and its ghost | the fork rocks once |
| 6 | | the balance fades in at rest while the fork turns to its middle; "Jewel strikes pallet" |
| 7 | | the balance swings; tick, tock |
| 8 | | the hand and its ghost |

## How many rocks

Compared in the chat before this task: 2, 3 or 4. Two show the whole cycle:
each stone lets a tooth go and catches the next. Three add the pattern, "every
rock, one tooth", and the speaker's clicks start to sound like a tick. Four add
a click that teaches nothing new. The user chose 3.

## How the model holds and rocks the fork

The mechanism's time drives the fork and the train (`forkFlips`, `stepper` in
`watch/model.ts`); the balance's clock (`BalanceClock`) makes that time. The
options:

1. **A new mode of the balance's clock: held by hand.** The mechanism's time
   stands between two tick windows, with the fork at a bank and a tooth on a
   stone. A rock moves the time through the next tick window, eased, in a
   fixed time. The balance is away, so its angle is not shown: it is 0, its
   rest, so that it fades in and out at rest with no jump.
   - For: the fork and the train move as they do in the running watch, from
     one source of time, so the teeth meet the stones as they do now. The
     train's clock, the strikes, the free spin's stop and the escape hand need
     no change. Going back is one more rock forward: the mechanism's time only
     goes forward, as `navigation.md` asks of a physical process.
   - Against: the balance's clock gets two more modes.
2. **A fork angle and a train position of their own, apart from the
   mechanism's time.**
   - Against: the train's clock and the strikes read the mechanism's time; a
     second source must be kept in step with it at each hand-over (the spin's
     stop, the balance's return). That is the bug the one clock prevents.
3. **The fork's steps as story animations, played backward on a step back.**
   - Against: a step back would turn the escape wheel backward. The wheel is
     driven forward; it cannot.

Chosen: 1.

### The details

- **Held:** the time stands where it is. From a swing, it stands at once if
  it is between tick windows, or at the end of the window that runs. So at
  click 2 the fork fades in still, wherever the hidden balance was.
- **A rock** moves the time from the next window's start to its end in
  `ROCK_SECONDS` (0.6 s), eased. At real speed a window is about 0.11 s: a
  snap, which the audience cannot follow. A hand moves smoothly. The
  time between windows moves nothing that shows (the balance is away), so the
  rock starts at the window's start, and the fork moves at the click.
- **To rest:** from held, the time moves from the next window's start to its
  middle, where the fork is on its centre line, in `ROCK_SECONDS`, from the
  moment the balance starts to fade in at rest. Every move by hand takes
  `ROCK_SECONDS`: one constant, and no move at a speed of its own (the user,
  2026-11-30). Then the clock is at rest, as after a settle. From
  rest back to held, the reverse: on to the window's end, while the balance
  fades out.
- **A jump** to a held click places the time at an extreme of the balance's
  swing, `rocks` half periods: the fork's bank alternates with the click. The
  fork's bank after a step is the phase of a physical process, as the balance's
  is: a step back rocks the fork forward, to the other bank.
- **A rock is a change, like a fade:** the model's `endAt` and `moving`
  include it, so a press during a rock is a jump (`navigation.md`, "A press
  during a move"), and a paused figure runs to its end.
- **The frontmatter:** `watchRocks: n`, the rocks so far on the slide. Each
  click needs its own state, or a click that rocks would change nothing. The
  number is the target; the model rocks once at any change of it.
- **The balance must be away.** `watch/deck.test.ts` fails if a held click
  shows a part that turns with the balance: at angle 0 against a fork at a
  bank, the jewel would be inside the fork.

## The article

A figure for each rock would be three figures of one picture. One figure, of
click 2, gets a button that rocks the fork at each press. A new kind of
control, an action: a button that does the same thing at each press, unlike a
`FigureButton`, which a second press undoes. It is the `article` setting
`action: rock`. For a reader who asks for reduced motion, a press is a jump,
as a step is.

The narration's parts follow the clicks: click 2's part keeps "The pallet fork
stops it" and the paragraph on the stones, with its figure; the balance's part
moves from `[click]` to `[click:4]`. The figure's alt text loses "The balance
wheel on the left," because the balance is not in it. The speaker notes get a
`[click]` for each rock, and "Each rock lets a tooth escape" moves to the first.
