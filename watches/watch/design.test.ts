// readDesign: the design as it is, and what it refuses.

import assert from "node:assert/strict";
import { test } from "node:test";
import designFile from "./design.json" with { type: "json" };
import { readDesign } from "./design.ts";
import { stepper } from "./model.ts";

/** design.json with one change. */
function changed(edit: (design: typeof designFile) => void): unknown {
  const copy = structuredClone(designFile);
  edit(copy);
  return copy;
}

test("design.json is a good design", () => {
  assert.doesNotThrow(() => readDesign(designFile));
});

test("a timing out of range throws, with its name", () => {
  const bad: [RegExp, (design: typeof designFile) => void][] = [
    [/timing.period/, (design) => (design.timing.period = 0)],
    [/timing.amplitude/, (design) => (design.timing.amplitude = -1)],
    [/timing.bank/, (design) => (design.timing.bank = 0)],
    [/timing.fourthLoop/, (design) => (design.timing.fourthLoop = 61)],
  ];
  for (const [message, edit] of bad) {
    assert.throws(() => readDesign(changed(edit)), message);
  }
});

test("a motion works whose gears are off their arbors throws", () => {
  const bad: [RegExp, (design: typeof designFile) => void][] = [
    [
      /motionWorks.minute.pinion/,
      (design) => (design.motionWorks.minute.pinion.arbor = [0, 0]),
    ],
    [
      /motionWorks.hour.arbor/,
      (design) => (design.motionWorks.hour.arbor = [1, 0]),
    ],
  ];
  for (const [message, edit] of bad) {
    assert.throws(() => readDesign(changed(edit)), message);
  }
});

test("an escape tooth whose outline would cross itself throws", () => {
  const bad: [RegExp, (design: typeof designFile) => void][] = [
    // the locking face would cross the back
    [/escapeTooth should/, (design) => (design.escapeTooth.foot = 0.3)],
    [/escapeTooth should/, (design) => (design.escapeTooth.back = 0.1)],
    [/escapeTooth.rise/, (design) => (design.escapeTooth.rise = 100)],
    [
      /escapeTooth.backControl/,
      (design) => (design.escapeTooth.backControl = [6, 0.9]),
    ],
    [
      /escapeTooth.backControl/,
      (design) => (design.escapeTooth.backControl = [-1, 0.3]),
    ],
    // the club's chin above its locking corner, or behind the tooth's back
    [/escapeTooth.chin/, (design) => (design.escapeTooth.chin = [9, 0.1])],
    [/escapeTooth.chin/, (design) => (design.escapeTooth.chin = [4, 0.7])],
  ];
  for (const [message, edit] of bad) {
    assert.throws(() => readDesign(changed(edit)), message);
  }
});

test("a fork without its two stones throws", () => {
  const bad: [RegExp, (design: typeof designFile) => void][] = [
    [/fork.stones/, (design) => design.fork.stones.pop()],
    [/fork.stones\[0\]/, (design) => (design.fork.stones[0] = [[0, 0]])],
  ];
  for (const [message, edit] of bad) {
    assert.throws(() => readDesign(changed(edit)), message);
  }
});

test("a point that is not finite throws", () => {
  assert.throws(
    () => readDesign(changed((design) => (design.watchCentre = [Infinity, 0]))),
    /watchCentre/,
  );
});

test("wheels that are not the train, in its order, throw", () => {
  const bad: ((design: typeof designFile) => void)[] = [
    // a sixth wheel, with the name of the first
    (design) => {
      const [first] = design.wheels;
      if (first) design.wheels.push(first);
    },
    // the third and the fourth swapped
    (design) => {
      const [third, fourth] = design.wheels.splice(2, 2);
      if (third && fourth) design.wheels.splice(2, 0, fourth, third);
    },
  ];
  for (const edit of bad) {
    assert.throws(() => readDesign(changed(edit)), /in that order/);
  }
});

test("stepper refuses a duration that is not a whole number of periods", () => {
  const timing = readDesign(designFile).timing;
  for (const duration of [0, 3, Infinity]) {
    assert.throws(() => stepper(timing, duration, 6, true), /whole number/);
  }
});
