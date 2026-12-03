// The Escapement slide's hand on the escape wheel and its ghost (model.ts,
// `escapeHandBeats`; docs/watch.md, "The hand on the escape wheel"): the
// hand and the ghost start at 12, and the ghost turns at half the hand's
// speed.

import assert from "node:assert/strict";
import { test } from "node:test";
import { at } from "../webgl/checked.ts";
import type { Renderer } from "../webgl/renderer.ts";
import type { Group } from "../webgl/scene.ts";
import { slideFrontmatter } from "./deck.ts";
import { GHOST_DASH, generate } from "./generate.ts";
import { escapeHandBeats, WatchModel } from "./model.ts";
import { stageState, watchState } from "./state.ts";

const watch = generate();
const handGroup = watch.groups.escapeHand;
const ghostGroup = watch.groups.escapeGhost;
const renderer = { updateMesh: () => undefined } as unknown as Renderer;
const RUNNING = { settled: false, spin: null, mainspring: null, lapse: 1 };
/** Degrees: the matrices are 32-bit floats. */
const TOLERANCE = 1e-3;

/** Degrees that `group` is turned in `matrices`, in (-180, 180]. */
function turned(matrices: Map<Group, Float32Array>, group: Group): number {
  const matrix = matrices.get(group) ?? assert.fail(`no ${group.name}`);
  return (Math.atan2(at(matrix, 1), at(matrix, 0)) * 180) / Math.PI;
}

/** `angle` in (-180, 180]. */
function wrapped(angle: number): number {
  const turn = ((angle % 360) + 360) % 360;
  return turn > 180 ? turn - 360 : turn;
}

/** The hand's and the ghost's angles, at each of `times` (ms), in order. */
function poses(
  model: WatchModel,
  times: readonly number[],
): { hand: number; ghost: number }[] {
  return times.map((now) => {
    const matrices = model.frame(now, renderer);
    return {
      hand: turned(matrices, handGroup),
      ghost: turned(matrices, ghostGroup),
    };
  });
}

/** A model that shows the hand at `click` (ms), after the watch has run
 *  from 0 without it. */
function shownAt(click: number): WatchModel {
  const model = new WatchModel(watch, 0);
  model.show({ ...RUNNING, escapeHand: false }, 0, true);
  model.frame(click - 1, renderer);
  model.show({ ...RUNNING, escapeHand: true }, click, false, click + 800);
  return model;
}

/** Each pose's hand and ghost: at 12 within a step, at rest on whole steps,
 *  and the ghost at half the hand's angle. */
function fromTwelve(
  pose: { hand: number; ghost: number },
  resting: boolean,
): void {
  assert.ok(
    Math.abs(pose.ghost - pose.hand / 2) < TOLERANCE,
    `the hand at ${String(pose.hand)}, the ghost at ${String(pose.ghost)}`,
  );
  if (resting) {
    const steps = pose.hand / 12;
    assert.ok(
      Math.abs(steps - Math.round(steps)) < TOLERANCE,
      `the hand rests at ${String(pose.hand)}`,
    );
  }
}

test("escapeHandBeats: both from 12, the ghost at half the hand's beats", () => {
  assert.deepEqual(escapeHandBeats(7, 7), { hand: 0, ghost: 0 });
  assert.deepEqual(escapeHandBeats(17, 7), { hand: 10, ghost: 5 });
});

test("the hand and the ghost point at 12 when they show, wherever the escape wheel is; then the ghost turns at half the hand's speed", () => {
  for (const click of [10_000, 10_300, 23_700]) {
    const model = shownAt(click);
    const [shows, ...later] = poses(model, [click, click + 900, click + 4000]);
    assert.ok(shows && Math.abs(wrapped(shows.hand)) < 12 + TOLERANCE);
    fromTwelve(shows, false);
    for (const pose of later) fromTwelve(pose, true);
  }
  // ten seconds, ten beats: the hand 120 degrees, the ghost 60 (at 20.2 s,
  // before the next tick starts to turn the wheel)
  const [tenSeconds] = poses(shownAt(10_000), [20_200]);
  assert.ok(tenSeconds);
  assert.ok(Math.abs(Math.abs(tenSeconds.hand) - 120) < TOLERANCE);
});

test("after a step back they turn on at their own pace while they fade; a step forward again starts them at 12", () => {
  const model = shownAt(10_000);
  model.show({ ...RUNNING, escapeHand: false }, 15_000, false, 15_800);
  const [fading] = poses(model, [15_400]);
  assert.ok(fading && Math.abs(fading.hand) > 12);
  fromTwelve(fading, true);
  model.show({ ...RUNNING, escapeHand: true }, 20_000, false, 20_800);
  const [again] = poses(model, [20_900]);
  assert.ok(again && Math.abs(again.hand) < 12 + TOLERANCE);
});

test("a jump to the hand's click starts both at 12 at once", () => {
  const model = new WatchModel(watch, 0);
  model.show({ ...RUNNING, escapeHand: true }, 5_000, true);
  const [start, later] = poses(model, [5_000, 9_000]);
  assert.ok(start && later);
  assert.ok(Math.abs(start.hand) < 12 + TOLERANCE);
  fromTwelve(later, true);
});

test("the ghost's dashes are about the rest shapes' 8 px and 6 px on the Escapement slide", async () => {
  const frontmatter = await slideFrontmatter("Escapement");
  const clicks = Number(frontmatter["clicks"]);
  const state = watchState(frontmatter, clicks) ?? assert.fail();
  assert.ok(state.escapeHand && state.show.includes("escape ghost"));
  const { scale } = stageState(watch, state).view;
  for (const [length, wanted] of [
    [GHOST_DASH.dash, 8],
    [GHOST_DASH.gap, 6],
  ] as const) {
    assert.ok(
      Math.abs(length * scale - wanted) < 0.5,
      `${String(length * scale)} px, not about ${String(wanted)}`,
    );
  }
});
