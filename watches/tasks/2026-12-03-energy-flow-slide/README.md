# A backup slide on how energy flows through the escapement

The plan, the options and the results are in [`PLAN.md`](PLAN.md).

- 2026-12-03: the arrows at `locked`, `unlock` and `landed` are now "tooth on
  stone", not "stone on tooth": each shows the force on the fork, as the
  narration explains it, and the arrow at a contact does not flip between
  stops (`docs/watch.md`, "The Energy slide"). This reverses "first the stone
  holds the wheel back" in the request.
- 2026-12-03: each arrow's tip now stops `LEADER_GAP` short of its contact,
  so that the head does not hide the tooth's tip on the stone. An arrow with
  its tail at the contact, pointing away, was mocked and rejected: its head
  ended at the next tooth, and it read as a pull (`docs/watch.md`, "The Energy
  slide").
- 2026-12-03: the lock now builds up over three clicks (the tooth's push, its
  turn of the fork, the pin), so the stops move to clicks 3 to 7. The turn
  shows only where a pin holds the fork. In the article, the lock is one
  figure with steps, and the unlock, impulse and drop figures have a button
  that plays the step at 1/50. The slide is tilted 20°, with the hairspring
  (`docs/watch.md`, "The Energy slide").
- 2026-12-04: the arrows are now live, a layer of the watch (`watchPushes`):
  the escapement's phase at each moment says which parts push which, so they
  change as the parts touch, during each step and the run. A new stop,
  `cross`, between the let-off and the kick (the solve now writes the kick's
  time), moves the stops to clicks 3 to 8. The turn now shows wherever the
  jewel does not touch the fork, so in the cross too. The time scale starts at
  click 3. The arrows no longer wait for a step to end (`textWaits` is gone).
  Round parts touch from their circles, and near-equal contacts share the
  push, so that the arrows do not jump (`docs/watch.md`, "The Energy slide").
- 2026-12-04: the turn's arc is now tangent to its line at every moment (its
  radius is the line's arm), with the lock's length and head; it no longer
  keeps the lock's radius, whose reason (a large pivot circle) had gone.
- 2026-12-04: no arrow on the jewel in the banking (after the strike): its
  push is real but about 3% of the impulse's, and its return after the drop
  confused. The turn's arc is tangent up to 1.4 times the lock's arm, and
  stays there farther out (the cross), where a tangent arc read as a second
  arrow.
- 2026-12-04: the turn's arc now sweeps 160° at every radius, so it is bigger
  farther from the pivot (the cross's is 1.4 times the lock's, at the cap),
  in place of the lock's length at every radius.
- 2026-12-04: click 0 shows the tooth's arrow alone; its line comes with the
  turn at click 1 (`watchPushes` names `line`), at the user's request.
- 2026-12-05: the slide's title is now "How the Hairspring Keeps Swinging", not
  "Energy Through the Escapement": the title says what the reader gets. Its
  short name is the Keeps Swinging slide, and the code's names follow it
  (`watch/keeps-swinging-view.ts`, the view `keeps swinging`, the class
  `keeps-swinging`).
