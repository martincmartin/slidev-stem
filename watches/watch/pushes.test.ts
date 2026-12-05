// The Keeps Swinging slide's pushes (watch/pushes.ts): at every moment of a tick,
// the parts that the escapement's phase says push each other touch, and the
// lines and turns say what the physics says (docs/watch.md, "The Keeps Swinging
// slide").

import assert from "node:assert/strict";
import { test } from "node:test";
import { slideProjection, worldOf } from "./callouts.ts";
import { slideFrontmatter } from "./deck.ts";
import { ESCAPEMENT, phaseAt, stopTime } from "./escapement.ts";
import type { SlowStop } from "./escapement.ts";
import { generate } from "./generate.ts";
import {
  checkShown,
  LINE,
  markShows,
  pushesAt,
  PushMarker,
  pushName,
  pushOf,
  pushProjection,
  TURN,
} from "./pushes.ts";
import type { PushLine, PushMark, PushTurn } from "./pushes.ts";

type Point = readonly [number, number];

const watch = generate();
const { design } = watch;
const { period } = design.timing;
const KEEPS_SWINGING_SLIDE = await slideFrontmatter(
  "How the Hairspring Keeps Swinging",
);
const marker = new PushMarker(
  watch,
  pushProjection(watch, KEEPS_SWINGING_SLIDE),
);
const pivot = slideProjection(watch, KEEPS_SWINGING_SLIDE)(
  worldOf(design, design.fork.pivot),
  watch.escapementTops.fork,
);

/** The marks at the stop `stop`. */
function marksAt(stop: SlowStop): PushMark[] {
  return marker.marksAt(stopTime(ESCAPEMENT, period, stop));
}

function markOf(stop: SlowStop, text: string): PushMark {
  return (
    marksAt(stop).find((mark) => pushName(mark.push) === text) ??
    assert.fail(`no ${text} at ${stop}`)
  );
}

/** The tooth's turn of the fork at `stop`. */
function toothTurn(stop: SlowStop): PushTurn {
  return markOf(stop, "tooth on stone").turn ?? assert.fail(`${stop}: no turn`);
}

/** The line of the tooth's push at `stop`. */
function toothLine(stop: SlowStop): PushLine {
  return markOf(stop, "tooth on stone").line ?? assert.fail(`${stop}: no line`);
}

test("at every moment of both ticks, the parts that the phase names touch", () => {
  const phases = new Set<string>();
  for (const tick of ESCAPEMENT.ticks) {
    // densely through the tick window, and each phase's first and last
    // moments
    const edges = [
      tick.start,
      tick.impulse,
      tick.kick,
      tick.drop,
      tick.strike,
      tick.bank,
      tick.end,
    ];
    const fractions = [
      ...edges.flatMap((edge) => [edge - 1e-7, edge, edge + 1e-7]),
    ];
    for (
      let fraction = tick.start - 0.01;
      fraction < tick.end + 0.01;
      fraction += 0.0001
    ) {
      fractions.push(fraction);
    }
    for (const fraction of fractions) {
      const time = fraction * period;
      const pushes = pushesAt(design, time);
      const found = marker.marksAt(time);
      phases.add(phaseAt(ESCAPEMENT, period, time));
      assert.deepEqual(
        found.map((mark) => pushName(mark.push)),
        pushes.map(pushName),
        `at ${fraction.toFixed(7)} (${phaseAt(ESCAPEMENT, period, time)})`,
      );
      for (const mark of found) {
        assert.ok(Math.abs(Math.hypot(...mark.way) - 1) < 1e-9);
      }
    }
  }
  assert.equal(phases.size, 6);
  // between the ticks, the lock holds
  assert.equal(phaseAt(ESCAPEMENT, period, period * 0.5), "locked");
});

test("each arrow moves smoothly from frame to frame at 1/50, as its parts roll and slide", () => {
  // a frame at 60 frames a second, 50 times slower
  const frame = 1 / 60 / 50;
  let checked = 0;
  let compared = 0;
  for (const tick of ESCAPEMENT.ticks) {
    /** Each push's last two frames, in one run of frames. */
    const last = new Map<string, { at: Point; way: Point }[]>();
    for (
      let time = (tick.start - 0.005) * period;
      time < (tick.end + 0.005) * period;
      time += frame
    ) {
      const phase = phaseAt(ESCAPEMENT, period, time);
      const shown = new Set<string>();
      checked++;
      for (const mark of marker.marksAt(time)) {
        const name = `${pushName(mark.push)} ${phase}`;
        shown.add(name);
        const runs = last.get(name) ?? [];
        const [before, previous] = runs;
        if (before && previous) {
          // the change of its move from one frame to the next: a corner
          // that a contact jumps to makes it as large as the jump
          const change = Math.hypot(
            mark.at[0] - 2 * previous.at[0] + before.at[0],
            mark.at[1] - 2 * previous.at[1] + before.at[1],
          );
          const turn =
            (Math.acos(
              Math.min(
                1,
                mark.way[0] * previous.way[0] + mark.way[1] * previous.way[1],
              ),
            ) *
              180) /
            Math.PI;
          const where = `${name} at ${(time / period).toFixed(6)}`;
          // a jump from one corner to the next is 6 px or more (the
          // jewel's polygon's corners, a face that lies flat on a face); a
          // corner that joins the share (`SHARE`) makes a kink of 2 px
          assert.ok(change < 3, `${where}: ${change.toFixed(2)} px`);
          // where a corner passes over a corner (the let-off; the tooth
          // that leaves the stone, at the drop), the push turns fast, up to
          // 41 degrees in a frame: the physics. A flip to the other side is
          // near 180
          assert.ok(turn < 60, `${where}: ${turn.toFixed(1)} degrees`);
          compared++;
        }
        last.set(name, [...runs, mark].slice(-2));
      }
      for (const name of last.keys()) if (!shown.has(name)) last.delete(name);
    }
  }
  // most frames have a push to compare
  assert.ok(compared > checked, `${String(compared)} of ${String(checked)}`);
});

test("each stop is in its phase", () => {
  const phaseOf = (stop: SlowStop): string =>
    phaseAt(ESCAPEMENT, period, stopTime(ESCAPEMENT, period, stop));
  assert.equal(phaseOf("locked"), "locked");
  assert.equal(phaseOf("unlock"), "unlock");
  assert.equal(phaseOf("cross"), "cross");
  assert.equal(phaseOf("impulse"), "impulse");
  assert.equal(phaseOf("drop"), "drop");
  assert.equal(phaseOf("landed"), "locked");
});

test("locked, the push between tooth and stone misses the pivot a little: the draw; after the let-off, by far", () => {
  for (const stop of ["locked", "landed"] as const) {
    const { arm } = toothLine(stop);
    assert.ok(arm > 3 && arm < 8, `${stop}: ${arm.toFixed(2)} px`);
  }
  for (const stop of ["cross", "impulse"] as const) {
    const { arm } = toothLine(stop);
    assert.ok(arm > 10, `${stop}: ${arm.toFixed(2)} px`);
  }
});

/** Whether `mark`'s push turns the fork clockwise on the slide. */
function turnsClockwise(mark: PushMark): boolean {
  const [x, y] = mark.at;
  const [wayX, wayY] = mark.way;
  return (x - pivot[0]) * wayY - (y - pivot[1]) * wayX > 0;
}

test("where the jewel does not touch the fork, the tooth's push has a turn: onto the pin at a lock, the other way after the let-off", () => {
  for (const stop of ["locked", "landed"] as const) {
    const { clockwise } = toothTurn(stop);
    assert.equal(
      clockwise,
      turnsClockwise(markOf(stop, "tooth on stone")),
      stop,
    );
    // the pin holds the fork against the tooth's turn
    assert.notEqual(
      clockwise,
      turnsClockwise(markOf(stop, "pin on fork")),
      stop,
    );
  }
  // the other stone, on the other bank
  assert.notEqual(toothTurn("landed").clockwise, toothTurn("locked").clockwise);
  // after the let-off the tooth turns the fork the way that it goes: away
  // from the bank where it locked
  assert.notEqual(toothTurn("cross").clockwise, toothTurn("locked").clockwise);
  // where the jewel and the fork push each other, the turn is both's
  for (const stop of ["unlock", "impulse"] as const) {
    assert.equal(markOf(stop, "tooth on stone").turn, null, stop);
  }
});

/** Slide px: each point's distance from `mark`'s line, positive on the far
 *  side from the pivot. */
function pastLine(
  mark: PushMark,
  points: readonly (readonly number[])[],
): number[] {
  const [x, y] = mark.at;
  const [wayX, wayY] = mark.way;
  const side = ([pointX, pointY]: readonly number[]): number =>
    ((pointX ?? x) - x) * wayY - ((pointY ?? y) - y) * wayX;
  const sign = -Math.sign(side(pivot));
  return points.map((point) => sign * side(point));
}

test("the turn's arc is tangent to its line near the pivot, and stays near it farther out, at every frame, with the same sweep", () => {
  const length = (turn: PushTurn): number =>
    turn.shaft
      .slice(1)
      .reduce(
        (sum, point, index) =>
          sum +
          Math.hypot(
            point[0] - (turn.shaft[index]?.[0] ?? 0),
            point[1] - (turn.shaft[index]?.[1] ?? 0),
          ),
        0,
      );
  const locked = length(toothTurn("locked"));
  let turns = 0;
  let far = 0;
  for (const tick of ESCAPEMENT.ticks) {
    for (
      let fraction = tick.start - 0.01;
      fraction < tick.end + 0.01;
      fraction += 0.0002
    ) {
      for (const mark of marker.marksAt(fraction * period)) {
        if (mark.turn === null) continue;
        turns++;
        const where = `${pushName(mark.push)} at ${fraction.toFixed(5)}`;
        const arm = mark.line?.arm ?? assert.fail(where);
        if (arm < 7) {
          assert.equal(mark.turn.radius, arm, where);
          // the arc touches the line, and does not cross it
          const past = Math.max(...pastLine(mark, mark.turn.shaft));
          assert.ok(
            past > -0.5 && past < 0.5,
            `${where}: ${past.toFixed(2)} px`,
          );
        } else {
          // far from the line, near the pivot: as far out as a lock's
          assert.ok(
            mark.turn.radius < 7.5,
            `${where}: ${String(mark.turn.radius)}`,
          );
          far++;
        }
        // on the slide, as long for its radius as at the lock: the same
        // sweep; the tilt shortens some arcs more than others
        const ratio =
          length(mark.turn) /
          mark.turn.radius /
          (locked / toothTurn("locked").radius);
        assert.ok(ratio > 0.8 && ratio < 1.25, `${where}: ${ratio.toFixed(2)}`);
      }
    }
  }
  assert.ok(turns > 0);
  // the cross's line is far from the pivot, and its turn near it
  assert.ok(far > 0);
  assert.ok(toothTurn("cross").radius < toothLine("cross").arm / 2);
});

test("each push's line reaches past the fork's pivot", () => {
  for (const stop of [
    "locked",
    "unlock",
    "cross",
    "impulse",
    "landed",
  ] as const) {
    for (const mark of marksAt(stop)) {
      if (mark.line === null) continue;
      const [start, end] = mark.line.ends;
      const length = Math.hypot(end[0] - start[0], end[1] - start[1]);
      const along =
        ((pivot[0] - start[0]) * (end[0] - start[0]) +
          (pivot[1] - start[1]) * (end[1] - start[1])) /
        length;
      assert.ok(along > 0 && along < length, `${stop}: ${pushName(mark.push)}`);
    }
  }
});

test("a slide shows all the marks, or the pushes that it names, and their lines and the turn if it names them", () => {
  const tooth = markOf("locked", "tooth on stone");
  const pin = markOf("locked", "pin on fork");
  assert.deepEqual(markShows(tooth, "all"), {
    push: true,
    line: true,
    turn: true,
  });
  assert.deepEqual(markShows(tooth, ["tooth on stone"]), {
    push: true,
    line: false,
    turn: false,
  });
  assert.deepEqual(markShows(tooth, ["tooth on stone", LINE]), {
    push: true,
    line: true,
    turn: false,
  });
  // a line shows only with its push
  assert.deepEqual(markShows(pin, ["tooth on stone", LINE, TURN]), {
    push: false,
    line: false,
    turn: true,
  });
  assert.deepEqual(checkShown(["pin on fork", LINE, TURN]), [
    "pin on fork",
    LINE,
    TURN,
  ]);
  assert.throws(() => checkShown(["jewel"]), /^Error: push/);
});

test("a push is two parts with one 'on'", () => {
  assert.deepEqual(pushOf("stone on tooth"), { by: "stone", on: "tooth" });
  for (const bad of ["stone", "stone on wheel", "pin on fork on stone"]) {
    assert.throws(() => pushOf(bad), /^Error: push/);
  }
});
