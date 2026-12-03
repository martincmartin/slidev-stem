// The pallet fork, held and rocked by hand, with the balance away (model.ts,
// "BY HAND"; docs/watch.md, "The fork, rocked by hand"): the Escapement
// slide's clicks before the balance comes back.

import assert from "node:assert/strict";
import { test } from "node:test";
import { at } from "../webgl/checked.ts";
import type { Renderer } from "../webgl/renderer.ts";
import type { Group } from "../webgl/scene.ts";
import { generate } from "./generate.ts";
import { Motion, ROCK_SECONDS, stillPose, WatchModel } from "./model.ts";
import type { WatchModelState } from "./model.ts";

const watch = generate();
const { timing, train } = watch.design;
const renderer = { updateMesh: () => undefined } as unknown as Renderer;
const RUNNING: WatchModelState = {
  settled: false,
  spin: null,
  mainspring: null,
  lapse: 1,
};
const AT_REST: WatchModelState = { ...RUNNING, settled: true };
const held = (rocks: number): WatchModelState => ({ ...RUNNING, rocks });
/** Degrees: the matrices are 32-bit floats. */
const TOLERANCE = 1e-3;
const ROCK_MS = ROCK_SECONDS * 1000;

const escapeGroup =
  watch.groups.wheels.get(train.escape) ?? assert.fail("no escape wheel");

/** Degrees that `group` is turned in `matrices`, unwrapped near 0. */
function turned(matrices: Map<Group, Float32Array>, group: Group): number {
  const matrix = matrices.get(group) ?? assert.fail(`no ${group.name}`);
  return (Math.atan2(at(matrix, 1), at(matrix, 0)) * 180) / Math.PI;
}

/** The fork's, the escape wheel's and the balance's angles at `now`. */
function pose(
  model: WatchModel,
  now: number,
): { fork: number; wheel: number; balance: number } {
  const matrices = model.frame(now, renderer);
  return {
    fork: turned(matrices, watch.groups.fork),
    wheel: turned(matrices, escapeGroup),
    balance: turned(matrices, watch.groups.balance),
  };
}

/** The escape wheel's turn from `from` to `to` (degrees), in beats. */
function beatsBetween(from: number, to: number): number {
  const degrees = ((to - from + 540) % 360) - 180;
  return degrees / train.escape.step;
}

/** A model whose fork a hand took at 100 ms, from a free swing: between two
 *  tick windows, so it stands at once. */
function heldModel(): WatchModel {
  const model = new WatchModel(watch, 0);
  model.show(RUNNING, 0, true);
  model.frame(50, renderer);
  model.show(held(0), 100, false);
  return model;
}

test("held by hand, the fork stands at a bank, and the wheel stands", () => {
  const model = heldModel();
  const first = pose(model, 150);
  assert.ok(
    Math.abs(Math.abs(first.fork) - timing.bank) < TOLERANCE,
    `the fork at ${String(first.fork)}, not at a bank`,
  );
  for (const now of [1000, 4000, 9000]) {
    const later = pose(model, now);
    assert.ok(Math.abs(later.fork - first.fork) < TOLERANCE);
    assert.ok(Math.abs(later.wheel - first.wheel) < TOLERANCE);
    // away, and still: where the running watch had it
    assert.ok(Math.abs(later.balance - first.balance) < TOLERANCE);
  }
  assert.equal(model.endAt(150), 150);
});

test("taken from a swing in a tick window, the fork runs on to its bank, then stands", () => {
  const model = new WatchModel(watch, 0);
  model.show(RUNNING, 0, true);
  // the first tick window: the balance's centre, a quarter period in
  const quarter = (timing.period / 4) * 1000;
  model.frame(quarter - 1, renderer);
  model.show(held(0), quarter, false);
  assert.equal(model.endAt(quarter), quarter + ROCK_MS);
  const stood = pose(model, quarter + ROCK_MS + 1);
  assert.ok(Math.abs(Math.abs(stood.fork) - timing.bank) < TOLERANCE);
  assert.ok(Math.abs(pose(model, 5000).fork - stood.fork) < TOLERANCE);
});

test("each rock turns the fork to its other bank in ROCK_SECONDS, and the wheel one beat, also on a step back", () => {
  const model = heldModel();
  let before = pose(model, 1000);
  // clicks 3, 4, 5, then back to 4 and 3: each change of rocks is one rock
  for (const [index, rocks] of [1, 2, 3, 2, 1].entries()) {
    const click = 2000 + index * 2000;
    model.show(held(rocks), click, false);
    assert.equal(model.endAt(click), click + ROCK_MS);
    assert.ok(model.moving(click + ROCK_MS / 2));
    const middle = pose(model, click + ROCK_MS / 2);
    assert.ok(Math.abs(middle.fork) < timing.bank - TOLERANCE);
    const after = pose(model, click + ROCK_MS + 1);
    assert.ok(!model.moving(click + ROCK_MS + 1));
    assert.ok(
      Math.abs(after.fork + before.fork) < TOLERANCE,
      `rock ${String(index + 1)}: ${String(before.fork)} to ${String(after.fork)}`,
    );
    // the train only goes forward
    assert.ok(Math.abs(beatsBetween(before.wheel, after.wheel) - 1) < 1e-3);
    before = after;
  }
});

test("to rest, the fork turns to where it is as the running balance passes its centre, as the balance fades in and comes to rest; back, it turns on to a bank", () => {
  const model = heldModel();
  model.show(held(1), 1000, false);
  const rocked = pose(model, 3000);
  // click 6: the balance comes back, at rest
  model.show(AT_REST, 4000, false);
  assert.equal(model.untilRest(4000), ROCK_MS);
  assert.equal(model.endAt(4000), 4000 + ROCK_MS);
  // the model's time only goes forward: sample in order
  const middle = pose(model, 4000 + ROCK_MS / 2);
  // the balance swings in as the running watch's does, to its centre
  assert.ok(Math.abs(middle.balance) > TOLERANCE);
  assert.ok(Math.abs(middle.fork) > TOLERANCE);
  assert.ok(Math.abs(middle.fork) < timing.bank - TOLERANCE);
  const rest = pose(model, 4000 + ROCK_MS + 1);
  assert.equal(rest.balance, 0);
  // the running fork as the balance passes its centre, in one of the
  // period's two ticks (the stones differ, so the two are not mirrored)
  const centred = [1, 3].map((quarter) =>
    turned(
      new Motion(watch).matrices((quarter * timing.period) / 4, 0),
      watch.groups.fork,
    ),
  );
  assert.ok(
    centred.some((fork) => Math.abs(rest.fork - fork) < TOLERANCE),
    `${String(rest.fork)} at rest, ${centred.join(" or ")} running`,
  );
  assert.equal(model.untilRest(4000 + ROCK_MS + 1), 0);
  // back to click 5: on to the other bank, while the balance fades out
  model.show(held(3), 7000, false);
  const back = pose(model, 7000 + ROCK_MS + 1);
  assert.ok(Math.abs(back.fork + rocked.fork) < TOLERANCE);
  assert.ok(Math.abs(beatsBetween(rocked.wheel, back.wheel) - 1) < 1e-3);
});

test("a jump to a held click puts the fork at a bank that alternates with the rocks, as its still does", () => {
  const forks = [0, 1, 2].map((rocks) => {
    const model = new WatchModel(watch, 0);
    model.show(held(rocks), 0, true);
    const fork = pose(model, 500).fork;
    assert.ok(Math.abs(Math.abs(fork) - timing.bank) < TOLERANCE);
    return fork;
  });
  assert.ok(Math.abs(at(forks, 0) + at(forks, 1)) < TOLERANCE);
  assert.ok(Math.abs(at(forks, 0) - at(forks, 2)) < TOLERANCE);
  assert.deepEqual(stillPose(timing, false, 0.37, 1), {
    time: timing.period / 2,
    swing: -timing.amplitude,
  });
});

test("the article's button rocks the held fork: at once for a reader who asks for reduced motion; a press during a rock ends it first", () => {
  const model = heldModel();
  const start = pose(model, 1000);
  model.rock(2000, true);
  const jumped = pose(model, 2000);
  assert.ok(Math.abs(jumped.fork + start.fork) < TOLERANCE);
  assert.equal(model.endAt(2000), 2000);
  model.rock(3000, false);
  model.rock(3000 + ROCK_MS / 2, false); // a second press, mid-rock
  const twice = pose(model, 3000 + ROCK_MS / 2 + ROCK_MS + 1);
  assert.ok(Math.abs(twice.fork - jumped.fork) < TOLERANCE);
  assert.ok(Math.abs(beatsBetween(jumped.wheel, twice.wheel) - 2) < 1e-3);
  // the balance drives a fork that no hand holds: no rock
  const running = new WatchModel(watch, 0);
  running.show(RUNNING, 0, true);
  running.rock(100, false);
  assert.equal(running.endAt(100), 100);
});
