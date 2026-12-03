// The escapement's motion as the watch plays it (watch/escapement.json, read
// by watch/model.ts): the parts touch where the escapement's phases say, and
// never go into each other (docs/watch.md, "The escapement's contacts").
// `node art/escapement-motion.ts --check` checks that the file is what the
// shapes give; these tests check what the model makes of it.

import assert from "node:assert/strict";
import { test } from "node:test";
import { balanceAngle, DESIGN, landingStone } from "../watch/design.ts";
import { ESCAPEMENT } from "../watch/escapement.ts";
import { generate } from "../watch/generate.ts";
import { BalanceClock, Motion, ROCK_SECONDS } from "../watch/model.ts";
import { EscapementShapes } from "./escapement-motion.ts";

const shapes = new EscapementShapes(DESIGN);
const motion = new Motion(generate());
const { timing } = DESIGN;
const { step } = DESIGN.train.escape;
/** px: how far one part may go into another. The tables are linear between
 *  keyframes that the solve simplified, so they are off by up to about
 *  0.01 px; one slide px at the closest close-up, 22 times the cover, is
 *  about 0.05 watch px. */
const OVERLAP = 0.05;
/** px: two parts this close touch. */
const TOUCH = 0.05;
/** s: the step between samples in a tick, and between ticks. */
const FINE = 0.0001;
const COARSE = 0.005;

/** The model's escapement at mechanism time `time` (s). */
function poseAt(time: number): { fork: number; wheel: number; swing: number } {
  return {
    fork: motion.forkAngle(time),
    wheel: motion.beats(time) * step,
    swing: balanceAngle(timing, time),
  };
}

/** Mechanism times through one period: fine in the ticks, coarse between. */
function samples(): number[] {
  const times: number[] = [];
  for (let time = 0; time < timing.period;) {
    times.push(time);
    const inTick = ESCAPEMENT.ticks.some(
      (tick) =>
        time >= tick.start * timing.period - COARSE &&
        time <= tick.end * timing.period,
    );
    time += inTick ? FINE : COARSE;
  }
  return times;
}

test("no part goes into another: the wheel and the fork, the jewel and the fork", () => {
  for (const time of samples()) {
    const { fork, wheel, swing } = poseAt(time);
    const at = `at ${(time * 1000).toFixed(1)} ms`;
    assert.ok(!shapes.wheelHitsFork(wheel, fork, OVERLAP), `wheel, ${at}`);
    assert.ok(!shapes.jewelHitsFork(swing, fork, OVERLAP), `jewel, ${at}`);
  }
});

test("the train only goes forward, a beat in each tick", () => {
  let last = -Infinity;
  for (const time of samples()) {
    const beats = motion.beats(time);
    assert.ok(beats >= last, `back at ${(time * 1000).toFixed(1)} ms`);
    last = beats;
  }
  assert.equal(motion.beats(timing.period), 2);
});

test("each tick: a tooth stays on its stone while the fork unlocks it, and lands on the other stone at the strike", () => {
  for (const window of [0, 1] as const) {
    const tick = ESCAPEMENT.ticks[window];
    // a tooth lands on one stone: the other is the one that unlocks
    const landed = landingStone(window);
    const unlocked = landed === 0 ? 1 : 0;
    const start = tick.start * timing.period;
    const strike = tick.strike * timing.period;
    const gaps = (time: number): [number, number] => {
      const { fork, wheel } = poseAt(time);
      return shapes.stoneGaps(wheel, fork, 1);
    };
    // locked before the tick, and still locked as the fork starts to turn
    for (const time of [start - COARSE, start + 2 * FINE]) {
      assert.ok(gaps(time)[unlocked] < TOUCH, `window ${String(window)}`);
      assert.equal(motion.beats(time), window);
    }
    assert.ok(poseAt(start + 2 * FINE).fork !== poseAt(start).fork);
    // the strike: the tooth on the other stone, the train a beat on
    assert.ok(gaps(strike)[landed] < TOUCH, `window ${String(window)}`);
    assert.equal(motion.beats(strike), window + 1);
    // the drop before it: a millisecond earlier, the tooth is still in the
    // air (the wheel falls a couple of degrees in about 3 ms)
    assert.ok(gaps(strike - 0.001)[landed] > 0.1, "a drop, before");
  }
});

test("the fork moves only when something pushes it: the jewel, or a tooth on a stone", () => {
  const times = samples();
  times.forEach((time, index) => {
    const next = times[index + 1];
    if (next === undefined) return;
    const now = poseAt(time);
    if (Math.abs(poseAt(next).fork - now.fork) < 1e-9) return;
    const jewel = shapes.jewelGap(now.swing, now.fork, 1);
    const teeth = Math.min(...shapes.stoneGaps(now.wheel, now.fork, 1));
    assert.ok(
      Math.min(jewel, teeth) < TOUCH,
      `at ${(time * 1000).toFixed(1)} ms: the jewel ${jewel.toFixed(3)} px away, a tooth ${teeth.toFixed(3)} px`,
    );
  });
});

test("moved by hand, the jewel never goes into the fork where the balance shows: taken from a swing, to rest and back", () => {
  const clock = new BalanceClock(timing, 0);
  // in the first tick window: the fork runs on to its bank
  const quarter = (timing.period / 4) * 1000;
  const rock = ROCK_SECONDS * 1000;
  // [start, the move, whether the balance shows]: in a rock from one held
  // click to the next it is away, and its angle stands (model.ts, `away`)
  const moves: [number, (now: number) => void, boolean][] = [
    [quarter, clock.hold.bind(clock), true], // fades out
    [2000, clock.rock.bind(clock), false],
    [4000, clock.settle.bind(clock), true], // click 6: to rest
    [6000, clock.hold.bind(clock), true], // back to click 5
  ];
  for (const [start, move, shows] of moves) {
    move(start);
    if (!shows) continue;
    for (let now = start; now <= start + rock + 10; now += 2) {
      const time = clock.time(now);
      const swing = clock.angle(now);
      const fork = motion.forkAngle(time);
      assert.ok(
        !shapes.jewelHitsFork(swing, fork, OVERLAP),
        `${String(now - start)} ms into the move at ${String(start)} ms`,
      );
    }
  }
});
