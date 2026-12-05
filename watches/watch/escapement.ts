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
  /** The fork leaves its bank: the tables' first time. The jewel pulls the
   *  stone out of its lock, and the wheel recoils. */
  readonly start: number;
  /** The let-off: the tooth leaves the locking face and pushes the stone's
   *  impulse face. The fork runs ahead of the jewel, across the notch's
   *  play. */
  readonly impulse: number;
  /** The kick: the fork meets the jewel, and pushes it from here. */
  readonly kick: number;
  /** The tooth leaves the stone, and the wheel turns free. */
  readonly drop: number;
  /** A tooth lands on the other stone: the tick, or the tock. */
  readonly strike: number;
  /** The fork reaches its other bank, on a banking pin: the fork's table's
   *  first time at 1. */
  readonly bank: number;
  /** The fork is at its bank and the wheel at its whole beat: the tables'
   *  last time. */
  readonly end: number;
  /** (fraction, turned): how far the fork has turned from the bank where it
   *  starts, 0, to the other, 1, from `start` to `end`. */
  readonly fork: readonly Point2[];
  /** (fraction, beats): how far the train has turned in the window, from 0
   *  at `start` to 1 at `end`. Before `impulse` it turns back (the recoil),
   *  and after `strike` it creeps on to 1 as the fork runs to its bank. */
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

/** Beats: how far back the recoil may turn the train, at most. */
const RECOIL_LIMIT = 0.25;

/** A table of (fraction, value) in time order, its values from `lowest` to
 *  1, 0 first, 1 last. */
function table(value: unknown, where: string, lowest = 0): Point2[] {
  if (!Array.isArray(value) || value.length < 2) {
    return fail(where, "a list of 2 or more (fraction, value) pairs");
  }
  const points = (value as unknown[]).map((pair, index): Point2 => {
    const at = `${where}[${String(index)}]`;
    if (
      !Array.isArray(pair) ||
      pair.length !== 2 ||
      typeof pair[1] !== "number" ||
      !(pair[1] >= lowest && pair[1] <= 1)
    ) {
      return fail(
        at,
        `a (fraction, value) pair, its value from ${String(lowest)} to 1`,
      );
    }
    return [fraction(pair[0], `${at}[0]`), pair[1]];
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
  const impulse = fraction(value["impulse"], `${where}.impulse`);
  const kick = fraction(value["kick"], `${where}.kick`);
  const drop = fraction(value["drop"], `${where}.drop`);
  const strike = fraction(value["strike"], `${where}.strike`);
  const fork = table(value["fork"], `${where}.fork`);
  const beats = table(value["beats"], `${where}.beats`, -RECOIL_LIMIT);
  const start = fork[0]?.[0] ?? 0;
  const end = fork.at(-1)?.[0] ?? 0;
  if (beats[0]?.[0] !== start || beats.at(-1)?.[0] !== end) {
    fail(`${where}.beats`, "from the fork's first time to its last");
  }
  const bank = fork.find(([, turned]) => turned === 1)?.[0] ?? end;
  if (!(
    start < impulse &&
    impulse < kick &&
    kick < drop &&
    drop < strike &&
    strike <= bank &&
    bank <= end
  )) {
    fail(
      where,
      "start, impulse, kick, drop, strike, bank and end in that order",
    );
  }
  beats.forEach(([time, turned], index) => {
    const before = beats[index - 1];
    if (before && time > impulse && turned < before[1]) {
      fail(`${where}.beats`, "never back after the impulse begins");
    }
    if (time <= impulse && turned > 0) {
      fail(`${where}.beats`, "0 or less until the impulse: still, or back");
    }
  });
  for (const [name, time] of [
    ["impulse", impulse],
    ["drop", drop],
    ["strike", strike],
  ] as const) {
    if (!beats.some(([at]) => at === time)) {
      fail(`${where}.beats`, `a keyframe at the ${name}`);
    }
  }
  return { start, impulse, kick, drop, strike, bank, end, fork, beats };
}

/** The motion in escapement.json, checked. */
function readEscapement(json: unknown): EscapementMotion {
  if (!isRecord(json) || json["format"] !== 4) {
    return fail("the file", "an object of format 4");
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

/** A moment of the first tick window that a slide can stop the mechanism
 *  at, in slow motion (`watchSlow`; docs/watch.md, "The Keeps Swinging slide"):
 *  locked, before the jewel comes; in the unlock; in the cross, where the
 *  fork runs ahead of the jewel; in the impulse; in the drop; and locked on
 *  the other stone, at its bank. */
export const SLOW_STOPS = [
  "locked",
  "unlock",
  "cross",
  "impulse",
  "drop",
  "landed",
] as const;
export type SlowStop = (typeof SLOW_STOPS)[number];

/** s of mechanism time: the stop `locked` is this long before the tick
 *  window starts, and `landed` this long after it ends. */
const STOP_MARGINS = { locked: 0.015, landed: 0.005 } as const;

/** The mechanism's time (s) of `stop`, in the first period: in tick window
 *  0. The stops inside a phase are at its middle, so that each contact of
 *  the phase holds there. */
export function stopTime(
  motion: EscapementMotion,
  period: number,
  stop: SlowStop,
): number {
  const [tick] = motion.ticks;
  const fraction = ((): number => {
    switch (stop) {
      case "locked":
        return tick.start - STOP_MARGINS.locked / period;
      case "unlock":
        return (tick.start + tick.impulse) / 2;
      case "cross":
        return (tick.impulse + tick.kick) / 2;
      case "impulse":
        return (tick.kick + tick.drop) / 2;
      case "drop":
        return (tick.drop + tick.strike) / 2;
      case "landed":
        return tick.end + STOP_MARGINS.landed / period;
    }
  })();
  return fraction * period;
}

/** What the escapement does at a moment, as its parts touch
 *  (docs/watch.md, "The escapement's contacts"): `locked`, a tooth on a
 *  stone and the fork on a banking pin; `unlock`, the jewel pulls the
 *  stone out; `cross`, after the let-off, the tooth pushes the fork ahead
 *  of the jewel; `impulse`, from the kick, the fork pushes the jewel;
 *  `drop`, the wheel turns free; `banking`, from the strike, the fork runs
 *  on to its bank. */
export type EscapementPhase =
  "locked" | "unlock" | "cross" | "impulse" | "drop" | "banking";

/** The phase at mechanism time `time` (s), with the period `period`. */
export function phaseAt(
  motion: EscapementMotion,
  period: number,
  time: number,
): EscapementPhase {
  const fraction = time / period - Math.floor(time / period);
  for (const tick of motion.ticks) {
    if (fraction < tick.start || fraction >= tick.bank) continue;
    if (fraction < tick.impulse) return "unlock";
    if (fraction < tick.kick) return "cross";
    if (fraction < tick.drop) return "impulse";
    if (fraction < tick.strike) return "drop";
    return "banking";
  }
  return "locked";
}
