# Author's to-do list for the day of the talk

**Covers:** the steps to give this talk, as a list to tick: before the day, on
the laptop before you leave, and in the room. **Read before** you give the talk,
or rehearse it. The links have the details and the reasons. Do not commit the
ticks.

## Before the day

- [ ] Rehearse with a clock, on a local build (below), not on `pnpm dev`. The
      talk's length is in [`AGENTS.md`](../AGENTS.md).
- [ ] Commit everything, and move it to `main`.
- [ ] Do the checks before a tag, then tag the commit: `given/watches/` and the
      date, with the event and the venue in the message
      ([talks.md](../../docs/talks.md#tag-rebuild-or-retire-a-talk)). An agent
      can do both.
- [ ] To publish the version that you give, push the tag
      ([talks.md](../../docs/talks.md#publish-a-talk)).

## On the laptop, before you leave

- [ ] Get the newest private files: `git pull` in `stem-private`, beside the
      checkout ([talks.md](../../docs/talks.md#private-files)).
- [ ] Check that the checkout is at the tag, with no changes: `git describe`
      prints the tag alone, and `git status` lists no file but this one.
- [ ] Make the PDF fallback: `pnpm export` writes `slides-export.pdf`. Open it
      once. It holds private content, so do not publish it.
- [ ] Build and serve the deck, at the root (`stem/`). Leave this terminal open:

      ```bash
      uv run tools/pages_preview.py watches
      ```

- [ ] Turn off the Wi-Fi, open the URL that it prints, and go through every
      click to the end. Check that:
  - the watch and the globe move.
  - each photo and logo shows, not a name or a description in its place. The
    Field Watch slide's watch is the Elgin
    ([slide-patterns.md](slide-patterns.md#borrowed-assets)).
  - the clips on the Field Watch and Dress Watch slides play.
  - the Questions slide shows lines from songs, not song titles
    ([slide-patterns.md](slide-patterns.md#words-that-run-on-their-own)).
- [ ] Pack the charger, the adapter for the projector or TV, and the clicker.

## In the room

- [ ] Plug in the charger. Turn on Do Not Disturb, and stop the screen from
      going to sleep.
- [ ] Set the second screen to extend the laptop's screen, not to mirror it.
- [ ] If the server stopped, start it again (above).
- [ ] Open the printed URL on the projector or TV, and make it full screen
      (**F**).
- [ ] Open the same URL with `presenter/1` after it on the laptop's screen: the
      slide, the next slide and the notes. The two windows stay at the same
      click.
- [ ] Step forward and back once: both windows move. Then go to the cover.
- [ ] Open `slides-export.pdf` in another window, behind the presenter view.
- [ ] Look at the screen from the back row. If the room is bright, ask the venue
      to turn off the lights over the screen
      ([measurements.md](measurements.md#the-timekeepers)).

## During the talk

- **P** pauses a film clip, and starts it again, from either window
  ([slide-patterns.md](slide-patterns.md#a-clip-that-loops)).
- Stay on the Questions slide during the questions: the song lines change with
  no click.
- If the live watch or the globe fails, find the same slide and click in the
  PDF. It has a page for each click, so a page's number is not the slide's.
