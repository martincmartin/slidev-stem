// The Energy slide's pushes (watch/pushes.ts): each push that the slide names
// touches at its stop, and its line passes the fork's pivot as the physics
// says (docs/watch.md, "The Energy slide").

import assert from "node:assert/strict";
import { test } from "node:test";
import { slideProjection, worldOf } from "./callouts.ts";
import { slideFrontmatter } from "./deck.ts";
import { generate } from "./generate.ts";
import { pushesOf, pushMarks, pushOf } from "./pushes.ts";
import type { PushMark } from "./pushes.ts";

const watch = generate();
const ENERGY_SLIDE = await slideFrontmatter("Energy Through the Escapement");
const marks = pushMarks(watch, ENERGY_SLIDE);
const pivot = slideProjection(watch, ENERGY_SLIDE)(
  worldOf(watch.design, watch.design.fork.pivot),
  watch.escapementTops.fork,
);
/** Slide px a watch px, on the Energy slide. */
const SCALE = (() => {
  const shown = slideProjection(watch, ENERGY_SLIDE);
  const z = watch.escapementTops.fork;
  const [x0, y0] = shown([0, 0], z);
  const [x1, y1] = shown([100, 0], z);
  return Math.hypot(x1 - x0, y1 - y0) / 100;
})();

/** Watch px from the fork's pivot to a push's line. */
function miss(mark: PushMark): number {
  const [x, y] = mark.at;
  const [wayX, wayY] = mark.way;
  return Math.abs((pivot[0] - x) * wayY - (pivot[1] - y) * wayX) / SCALE;
}

function markOf(stop: keyof typeof marks, text: string): PushMark {
  const push = pushOf(text);
  const found = marks[stop]?.find(
    (mark) => mark.push.by === push.by && mark.push.on === push.on,
  );
  return found ?? assert.fail(`no ${text} at ${stop}`);
}

test("every push that the slide names touches at its stop, with a unit way", () => {
  const pushes = pushesOf(ENERGY_SLIDE);
  for (const [stop, list] of Object.entries(pushes)) {
    const found = marks[stop as keyof typeof marks] ?? [];
    assert.equal(found.length, list.length, stop);
    for (const mark of found) {
      assert.ok(Math.abs(Math.hypot(...mark.way) - 1) < 1e-9, stop);
    }
  }
  assert.deepEqual(marks.drop, []);
});

test("locked, the push between tooth and stone misses the pivot a little: the draw; in the impulse, by far", () => {
  for (const stop of ["locked", "landed"] as const) {
    const locked = miss(markOf(stop, "stone on tooth"));
    assert.ok(locked > 3 && locked < 8, `${stop}: ${locked.toFixed(2)} px`);
  }
  const impulse = miss(markOf("impulse", "tooth on stone"));
  assert.ok(impulse > 10, `impulse: ${impulse.toFixed(2)} px`);
});

test("each push's line reaches past the fork's pivot", () => {
  for (const list of Object.values(marks)) {
    for (const mark of list) {
      if (mark.line === null) continue;
      const [start, end] = mark.line;
      const length = Math.hypot(end[0] - start[0], end[1] - start[1]);
      const along =
        ((pivot[0] - start[0]) * (end[0] - start[0]) +
          (pivot[1] - start[1]) * (end[1] - start[1])) /
        length;
      assert.ok(along > 0 && along < length, JSON.stringify(mark.push));
    }
  }
});

test("a push is two parts with one 'on', and a slide's pushes are at stops", () => {
  assert.deepEqual(pushOf("stone on tooth"), { by: "stone", on: "tooth" });
  for (const bad of ["stone", "stone on wheel", "pin on fork on stone"]) {
    assert.throws(() => pushOf(bad), /^Error: push/);
  }
  assert.throws(
    () => pushesOf({ pushes: { tick: ["stone on tooth"] } }),
    /pushes: tick/,
  );
  assert.throws(() => pushesOf({}), /pushes:/);
});
