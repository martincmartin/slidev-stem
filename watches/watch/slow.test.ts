// Slow motion of a tick (`watchSlow`; model.ts, SLOW MOTION): a step plays
// to its stop at 1/SLOW_MOTION.factor and holds it; a step back cuts on to
// the stop a period later; the run is slow in each tick and fast between
// them (docs/watch.md, "The Keeps Swinging slide").

import assert from "node:assert/strict";
import { test } from "node:test";
import { DESIGN, balanceAngle } from "./design.ts";
import { ESCAPEMENT, SLOW_STOPS, stopTime } from "./escapement.ts";
import { BalanceClock, SLOW_MOTION, stillPose, WatchModel } from "./model.ts";
import { generate } from "./generate.ts";

const { timing } = DESIGN;
const { period } = timing;
const at = (stop: (typeof SLOW_STOPS)[number]): number =>
  stopTime(ESCAPEMENT, period, stop);

test("the stops are in the first tick window's order, inside its span", () => {
  const [tick] = ESCAPEMENT.ticks;
  const times = SLOW_STOPS.map(at);
  times.forEach((time, index) => {
    assert.ok(index === 0 || time > (times[index - 1] ?? 0));
  });
  assert.ok(at("unlock") > tick.start * period);
  assert.ok(at("drop") < tick.strike * period);
  assert.ok(at("landed") > tick.end * period);
});

test("a step plays to its stop at 1/50, and holds it there, the balance with it", () => {
  const clock = new BalanceClock(timing, 0);
  clock.placeSlow("locked", 0);
  clock.slow("unlock", 1000);
  const span = at("unlock") - at("locked");
  const end = 1000 + span * SLOW_MOTION.factor * 1000;
  assert.equal(clock.moveEnd(1000), end);
  // halfway, half the way
  const half = clock.time((1000 + end) / 2);
  assert.ok(Math.abs(half - (at("locked") + span / 2)) < 1e-9);
  // then it stands at the stop, with the balance where the running watch
  // has it
  for (const now of [end, end + 5000]) {
    assert.ok(Math.abs(clock.time(now) - at("unlock")) < 1e-9);
    assert.equal(clock.angle(now), balanceAngle(timing, clock.time(now)));
  }
  assert.equal(clock.moveEnd(end + 5000), end + 5000);
});

test("a step back cuts to the stop a period later: the time only goes forward", () => {
  const clock = new BalanceClock(timing, 0);
  clock.placeSlow("impulse", 0);
  clock.slow("unlock", 100);
  assert.equal(clock.moveEnd(100), 100);
  assert.ok(Math.abs(clock.time(100) - (at("unlock") + period)) < 1e-9);
});

test("the run is slow in a tick and fast between ticks, and only goes forward", () => {
  const clock = new BalanceClock(timing, 0);
  clock.placeSlow("landed", 0);
  clock.slow("run", 0);
  const [tick] = ESCAPEMENT.ticks;
  let last = clock.time(0);
  const rates: number[] = [];
  for (let now = 10; now <= 40_000; now += 10) {
    const time = clock.time(now);
    assert.ok(time >= last, `back at ${String(now)} ms`);
    rates.push(((time - last) * 1000) / 10);
    last = time;
  }
  // a whole period goes by, and more
  assert.ok(last - at("landed") > period);
  // inside a tick, 50 times slower; in the free swing, at `fast`
  assert.ok(Math.abs(Math.min(...rates) - 1 / SLOW_MOTION.factor) < 1e-6);
  assert.ok(Math.abs(Math.max(...rates) - 1 / SLOW_MOTION.fast) < 1e-6);
  // where a tick runs, in the next period, the rate is the slow one
  const middle = ((tick.impulse + tick.drop) / 2 + 1) * period;
  const index = rates.findIndex((_, each) => {
    const now = 10 * (each + 1);
    return clock.time(now) >= middle;
  });
  assert.ok(Math.abs((rates[index] ?? 0) - 1 / SLOW_MOTION.factor) < 1e-6);
});

test("a still in slow motion shows the stop, and the run at its impulse", () => {
  assert.deepEqual(stillPose(timing, false, 0.37, null, "drop"), {
    time: at("drop"),
    swing: balanceAngle(timing, at("drop")),
  });
  assert.equal(stillPose(timing, false, 0.37, null, "run").time, at("impulse"));
});

test("the model counts a step to a stop as a move: a press then is a jump", () => {
  const model = new WatchModel(generate(), 0);
  const state = { settled: false, spin: null, mainspring: null, lapse: 1 };
  model.show({ ...state, slow: "locked" }, 0, true);
  model.show({ ...state, slow: "unlock" }, 1000, false);
  assert.ok(model.moving(1500));
  const end = model.endAt(1500);
  assert.ok(end > 1500);
  assert.ok(!model.moving(end));
  // leaving slow motion, the balance swings on from where it stood
  model.show(state, end + 100, false);
  assert.ok(!model.moving(end + 200));
});

test("the speed is 1/50 at a stop and on the way to it; in the run, 1/50 in a tick and 1 in the free swing", () => {
  const clock = new BalanceClock(timing, 0);
  assert.equal(clock.speed(0), 1);
  clock.placeSlow("locked", 0);
  assert.equal(clock.speed(0), 1 / SLOW_MOTION.factor);
  clock.slow("unlock", 1000);
  assert.equal(clock.speed(1500), 1 / SLOW_MOTION.factor);
  clock.slow("run", 1500);
  const speeds: number[] = [];
  for (let now = 1500; now <= 30_000; now += 10) speeds.push(clock.speed(now));
  assert.ok(Math.abs(Math.min(...speeds) - 1 / SLOW_MOTION.factor) < 1e-6);
  assert.ok(Math.abs(Math.max(...speeds) - 1 / SLOW_MOTION.fast) < 1e-6);
  clock.resume(30_000);
  assert.equal(clock.speed(30_000), 1);
});
