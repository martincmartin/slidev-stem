import assert from "node:assert/strict";
import { test } from "node:test";
import {
  acrossRow,
  DRAWING,
  runsOf,
  type Maker,
  type RowStep,
} from "./watch-row.ts";

const LEFT: Maker = { name: "Left", flag: "usa" };
const MIDDLE: Maker = { name: "Middle", flag: "switzerland" };
const RIGHT: Maker = { name: "Right", flag: "none" };
const MAKERS = [LEFT, MIDDLE, RIGHT];

function row(...shares: number[]): RowStep {
  return { of: "watches", shares };
}

test("the runs stand side by side, in the makers' order, to a tenth", () => {
  assert.deepEqual(runsOf(MAKERS, row(22.5, 67.5, 10), 6), [
    { maker: LEFT, start: 0, end: 1.4 },
    { maker: MIDDLE, start: 1.4, end: 5.4 },
    { maker: RIGHT, start: 5.4, end: 6 },
  ]);
});

test("a maker with no share has an empty run where its watches would come in", () => {
  assert.deepEqual(runsOf(MAKERS, row(40, 60, 0), 6), [
    { maker: LEFT, start: 0, end: 2.4 },
    { maker: MIDDLE, start: 2.4, end: 6 },
    { maker: RIGHT, start: 6, end: 6 },
  ]);
});

test("a share that is almost a whole watch leaves no thin slice", () => {
  assert.equal(runsOf(MAKERS, row(17, 83, 0), 6)[0]?.end, 1);
});

test("shares that are not one for each maker, or not 100 in all, throw", () => {
  assert.throws(() => runsOf(MAKERS, row(40, 60), 6));
  assert.throws(() => runsOf(MAKERS, row(40, 50, 0), 6));
  assert.throws(() => runsOf(MAKERS, row(-10, 110, 0), 6));
});

test("a border between two watches is midway between them", () => {
  assert.equal(acrossRow(0, 6), 0);
  assert.equal(acrossRow(3, 6), 0.5);
  assert.equal(acrossRow(6, 6), 1);
});

test("a border inside a watch cuts it between its edges, 4 and 96", () => {
  const { left, width } = DRAWING;
  const cuts = [2.1, 2.4, 2.9].map(
    (border) => (acrossRow(border, 6) * 6 - 2) * width + left,
  );
  assert.deepEqual(
    cuts.map((cut) => Number(cut.toFixed(1))),
    [26.9, 44.6, 74.1],
  );
});
