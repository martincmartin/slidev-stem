// The escapement's motion in each tick: where the pallet fork and the escape
// wheel are, as tables. art/escapement-motion.ts solves them from the shapes
// and writes escapement.json; the model reads them here, and nothing here
// solves (docs/watch.md, "The escapement's contacts"). Types do not check
// JSON, so `readEscapement` checks each value at load. The file holds no
// angle of the fork: the fork's table says how far it has turned from one
// bank to the other, and the banks are in design.json (`timing.bank`).

import { isRecord } from "../webgl/checked.ts";
import type { Point2 } from "../webgl/mesh.ts";
import motionFile from "./escapement.json" with { type: "json" };

/** One tick window, in fractions of the period. */
export interface Tick {
  /** The fork leaves its bank: the tables' first time. */
  readonly start: number;
  /** A tooth lands on the other stone: the tick, or the tock. */
  readonly strike: number;
  /** The fork reaches its other bank: the tables' last time. */
  readonly end: number;
  /** (fraction, turned): how far the fork has turned from the bank where it
   *  starts, 0, to the other, 1, from `start` to `end`. */
  readonly fork: readonly Point2[];
  /** (fraction, beats): how far the train has turned in the window, from 0
   *  at `start` to 1 at `strike` and after. */
  readonly beats: readonly Point2[];
}

/** The period's two ticks: in the first the fork turns from its negative
 *  bank to its positive one, in the second back. */
export interface EscapementMotion {
  readonly ticks: readonly [Tick, Tick];
}

function fail(where: string, wanted: string): never {
  throw new Error(`escapement.json: ${where} should be ${wanted}`);
}

function fraction(value: unknown, where: string): number {
  if (typeof value !== "number" || !(value >= 0 && value <= 1)) {
    return fail(where, "a number from 0 to 1");
  }
  return value;
}

/** A table of (fraction, value) in time order, its values from 0 to 1, 0
 *  first, 1 last. */
function table(value: unknown, where: string): Point2[] {
  if (!Array.isArray(value) || value.length < 2) {
    return fail(where, "a list of 2 or more (fraction, value) pairs");
  }
  const points = (value as unknown[]).map((pair, index): Point2 => {
    const at = `${where}[${String(index)}]`;
    if (
      !Array.isArray(pair) ||
      pair.length !== 2 ||
      typeof pair[1] !== "number" ||
      !Number.isFinite(pair[1])
    ) {
      return fail(at, "a (fraction, value) pair");
    }
    return [fraction(pair[0], `${at}[0]`), fraction(pair[1], `${at}[1]`)];
  });
  points.forEach(([time], index) => {
    const before = points[index - 1];
    if (before !== undefined && time < before[0]) {
      fail(where, "in time order");
    }
  });
  if (points[0]?.[1] !== 0 || points.at(-1)?.[1] !== 1) {
    fail(where, "0 first and 1 last");
  }
  return points;
}

function readTick(value: unknown, where: string): Tick {
  if (!isRecord(value)) return fail(where, "an object");
  const strike = fraction(value["strike"], `${where}.strike`);
  const fork = table(value["fork"], `${where}.fork`);
  const beats = table(value["beats"], `${where}.beats`);
  const start = fork[0]?.[0] ?? 0;
  const end = fork.at(-1)?.[0] ?? 0;
  if (beats[0]?.[0] !== start || beats.at(-1)?.[0] !== end) {
    fail(`${where}.beats`, "from the fork's first time to its last");
  }
  if (!(start < strike && strike <= end)) {
    fail(`${where}.strike`, "after the start, and not after the end");
  }
  beats.forEach(([time, turned], index) => {
    const before = beats[index - 1];
    if (before && turned < before[1]) {
      fail(`${where}.beats`, "never back");
    }
    if (time >= strike && turned !== 1) {
      fail(`${where}.beats`, "1 from the strike on");
    }
  });
  if (!beats.some(([time]) => time === strike)) {
    fail(`${where}.beats`, "a keyframe at the strike");
  }
  return { start, strike, end, fork, beats };
}

/** The motion in escapement.json, checked. */
function readEscapement(json: unknown): EscapementMotion {
  if (!isRecord(json) || json["format"] !== 2) {
    return fail("the file", "an object of format 2");
  }
  const ticks = json["ticks"];
  if (!Array.isArray(ticks) || ticks.length !== 2) {
    return fail("ticks", "two ticks");
  }
  const first = readTick(ticks[0], "ticks[0]");
  const second = readTick(ticks[1], "ticks[1]");
  if (!(first.end < second.start)) fail("ticks", "one after the other");
  return { ticks: [first, second] };
}

/** The watch's escapement, from escapement.json. */
export const ESCAPEMENT: EscapementMotion = readEscapement(motionFile);
