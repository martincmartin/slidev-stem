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
import { forkShapes } from "../watch/escapement-shapes.ts";
import { distanceToSegment, edgesOf, placed } from "../webgl/polygon.ts";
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

/** Beats: the most that the recoil turns the train back, about 1.5 degrees
 *  of the escape wheel (docs/watch.md, "The escapement's contacts"). */
const RECOIL = 0.125;
/** Beats: how far the train may still be from its whole beat at the
 *  strike: the draw lets it creep on as the fork runs to its bank. */
const CREEP = 0.05;

test("the train goes back only while the fork unlocks it, by the recoil, and a beat in each tick", () => {
  let last = -Infinity;
  for (const time of samples()) {
    const beats = motion.beats(time);
    if (beats < last) {
      const tick = ESCAPEMENT.ticks.find(
        (each) =>
          time >= each.start * timing.period &&
          time <= each.impulse * timing.period + FINE,
      );
      const at = `${(time * 1000).toFixed(1)} ms`;
      assert.ok(tick !== undefined, `back at ${at}, outside an unlock`);
      const window = ESCAPEMENT.ticks.indexOf(tick);
      assert.ok(beats >= window - RECOIL, `back too far at ${at}`);
    }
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
    // locked before the tick, and still locked as the fork starts to turn,
    // the wheel still or turned back a little; on its stone until the
    // let-off
    const impulse = tick.impulse * timing.period;
    assert.equal(motion.beats(start - COARSE), window);
    for (const time of [start - COARSE, start + 2 * FINE, impulse]) {
      assert.ok(gaps(time)[unlocked] < TOUCH, `window ${String(window)}`);
      assert.ok(motion.beats(time) <= window);
    }
    assert.ok(poseAt(start + 2 * FINE).fork !== poseAt(start).fork);
    // the strike: the tooth on the other stone, the train nearly a beat on;
    // the whole beat when the fork reaches its bank
    assert.ok(gaps(strike)[landed] < TOUCH, `window ${String(window)}`);
    const beats = motion.beats(strike);
    assert.ok(beats > window + 1 - CREEP && beats <= window + 1);
    assert.equal(motion.beats(tick.end * timing.period), window + 1);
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

test("the lever rests on a banking pin at each bank, and clears both pins between", () => {
  const { heading, bankingPins, bankingPinRadius } = DESIGN.fork;
  const pins = placed(bankingPins, heading);
  /** px: from each pin's edge to the fork's outline, at fork angle `fork`. */
  const gaps = (fork: number): number[] => {
    const edges = edgesOf(forkShapes(DESIGN, fork).outline);
    return pins.map(
      (pin) =>
        Math.min(
          ...edges.map(([start, end]) => distanceToSegment(pin, start, end)),
        ) - bankingPinRadius,
    );
  };
  for (const [index, bank] of [-timing.bank, timing.bank].entries()) {
    assert.ok(Math.abs(gaps(bank)[index] ?? NaN) < 1e-6, `at ${String(bank)}`);
  }
  for (let fork = -timing.bank + 0.5; fork < timing.bank; fork += 0.5) {
    for (const gap of gaps(fork)) {
      assert.ok(gap > 0.01, `at ${String(fork)}: ${gap.toFixed(3)} px`);
    }
  }
});
