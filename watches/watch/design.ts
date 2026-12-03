// The watch's design: what art/watch_design.py writes to design.json. Types do
// not check JSON, so `readDesign` checks each value at load, and turns each
// name into a reference to its object, once.

import { at, isRecord } from "../webgl/checked.ts";
import type { Point2 } from "../webgl/mesh.ts";
import designFile from "./design.json" with { type: "json" };

export interface Timing {
  /** s: one swing of the balance. */
  readonly period: number;
  /** Degrees each way from centre. */
  readonly amplitude: number;
  /** Degrees: the fork's swing each side of its centre line. */
  readonly bank: number;
  /** s: one turn of the fourth wheel. */
  readonly fourthLoop: number;
}

/** The balance's angle at mechanism time `time` (degrees, clockwise). At the
 *  end of its swing at time 0. */
export function balanceAngle(timing: Timing, time: number): number {
  return timing.amplitude * Math.cos((2 * Math.PI * time) / timing.period);
}

/** The bank (degrees) that tick window `window` turns the fork from: the
 *  first turns it from -bank to +bank, the second back. */
export function startBank(window: 0 | 1, bank: number): number {
  return window === 0 ? -bank : bank;
}

/** The middle of tick window `window`, as a fraction of the period: where
 *  the balance passes its centre, a quarter period after an extreme. */
export function windowMiddle(window: 0 | 1): number {
  return window === 0 ? 0.25 : 0.75;
}

/** The stone, 0 (exit) or 1 (entry), that a tooth lands on in tick window
 *  `window`: the first unlocks the exit stone, and a tooth lands on the
 *  entry. */
export function landingStone(window: 0 | 1): 0 | 1 {
  return window === 0 ? 1 : 0;
}

/** A wheel and the pinion on its arbor. */
export interface Wheel {
  readonly name: string;
  readonly teeth: number;
  readonly pitchRadius: number;
  /** The root circle: the wheel hides what is below it inside this. */
  readonly inner: number;
  /** The tip circle. */
  readonly outer: number;
  readonly depth: number;
  readonly pitch: number;
  readonly spokes: number;
  readonly leaves: number;
  readonly pinionRadius: number | null;
  /** Degrees a beat. */
  readonly step: number;
  /** From the watch centre. */
  readonly arbor: Point2;
  /** The wheel whose pinion this one's teeth turn. */
  readonly driven: Wheel | null;
  readonly toothPhase: number;
  readonly pinionPhase: number | null;
}

/** A pinion of the motion works: it drives a wheel. */
export interface DrivingPinion {
  readonly name: string;
  readonly leaves: number;
  /** Its pitch radius. */
  readonly radius: number;
  /** Degrees from screen angle 0 to leaf 0's centre line. */
  readonly phase: number;
  /** Degrees a beat. */
  readonly step: number;
  /** From the watch centre. */
  readonly arbor: Point2;
}

/** A wheel of the motion works: a pinion drives it. */
export interface DrivenWheel {
  readonly name: string;
  readonly teeth: number;
  readonly pitchRadius: number;
  /** The root circle. */
  readonly inner: number;
  /** The tip circle. */
  readonly outer: number;
  readonly depth: number;
  readonly pitch: number;
  readonly spokes: number;
  /** Degrees a beat. */
  readonly step: number;
  /** From the watch centre. */
  readonly arbor: Point2;
  readonly toothPhase: number;
  /** The pinion that turns this wheel's teeth. */
  readonly driver: DrivingPinion;
  /** The pinion on its own arbor, which drives the next wheel; null if
   *  there is none. */
  readonly pinion: DrivingPinion | null;
}

/** The gears that turn the hour hand (art/watch_design.py, MotionWorks):
 *  the cannon pinion, on the centre arbor, drives the minute wheel, and the
 *  minute wheel's pinion drives the hour wheel, about the centre arbor. */
export interface MotionWorks {
  readonly cannon: DrivingPinion;
  readonly minute: DrivenWheel;
  readonly hour: DrivenWheel;
}

/** Turns of the minute hand to one of the hour hand: 12. */
export function hourRatio({ minute, hour }: MotionWorks): number {
  return (
    (minute.teeth / minute.driver.leaves) * (hour.teeth / hour.driver.leaves)
  );
}

export interface BalanceDesign {
  readonly radius: number;
  readonly arbor: Point2;
  readonly impulsePinRadius: number;
  readonly pinDirection: number;
  readonly studAngle: number;
}

export interface ForkDesign {
  readonly pivot: Point2;
  readonly heading: number;
  /** (along, across) from the pivot. */
  readonly outline: readonly Point2[];
  /** The exit stone and the entry stone, each as (along, across) from the
   *  pivot: its locking corner, its let-off corner, its back to its far end,
   *  and its locking face, straight, with draw, back to the locking
   *  corner. */
  readonly stones: readonly [readonly Point2[], readonly Point2[]];
  /** Where the pallet's leader aims, (along, across) from the pivot, in the
   *  lower arm (`pallet_aim` in art/watch_design.py). */
  readonly aim: Point2;
  /** The banking pins' centres, (along, across) from the pivot with the
   *  fork at its centre line: the one that the lever rests on at -bank,
   *  then at +bank. They do not turn with the fork. */
  readonly bankingPins: readonly [Point2, Point2];
  readonly bankingPinRadius: number;
}

/** An escape tooth's shape (`ClubTooth` in art/watch_design.py). Angles are
 *  in tooth pitches behind the locking corner. */
export interface EscapeTooth {
  /** px: the heel, on the tip circle, is this much farther out than the
   *  locking corner. */
  readonly rise: number;
  /** The heel. */
  readonly heel: number;
  /** The foot of the club's short front face, the locking face, which leans
   *  further than the stem: px out from the root circle, and pitches. */
  readonly chin: Point2;
  /** Where the stem's front meets the root circle. */
  readonly foot: number;
  /** Where the back of the tooth meets the root circle. */
  readonly back: number;
  /** The control point of the back's curve: px out from the root circle,
   *  and pitches. */
  readonly backControl: Point2;
}

/** The going train's wheels, by their place in it. */
export interface Train {
  readonly barrel: Wheel;
  readonly centre: Wheel;
  readonly third: Wheel;
  readonly fourth: Wheel;
  readonly escape: Wheel;
}

/** The wheels' names, in train order: design.json lists them so. */
const TRAIN_ORDER = ["barrel", "centre", "third", "fourth", "escape"] as const;

export interface Design {
  readonly canvas: { readonly width: number; readonly height: number };
  readonly watchCentre: Point2;
  readonly timing: Timing;
  /** In train order: barrel, centre, third, fourth, escape. */
  readonly wheels: readonly Wheel[];
  /** The same wheels, by name. */
  readonly train: Train;
  readonly escapeSolid: boolean;
  /** Degrees: the screen angle of tooth 0's locking corner. */
  readonly escapePhase: number;
  readonly escapeTooth: EscapeTooth;
  readonly balance: BalanceDesign;
  readonly fork: ForkDesign;
  /** The round parts a part is hidden inside, back to front: wheels, then
   *  the balance. */
  readonly stack: readonly (Wheel | "balance")[];
  readonly case: {
    readonly caseRadius: number;
    readonly bezelRadius: number;
    readonly ringRadius: number;
  };
  readonly hands: { readonly hour: number; readonly minute: number };
  readonly motionWorks: MotionWorks;
}

type Json = unknown;

/** A wheel while `readDesign` makes it: it sets `driven` when every wheel is
 *  made. */
type Draft<Made> = { -readonly [Key in keyof Made]: Made[Key] };

function fail(where: string, wanted: string): never {
  throw new Error(`design.json: ${where} should be ${wanted}`);
}

function record(value: Json, where: string): Record<string, Json> {
  if (!isRecord(value)) return fail(where, "an object");
  return value;
}

function field(
  parent: Record<string, Json>,
  name: string,
  where: string,
): Json {
  if (!(name in parent)) return fail(`${where}.${name}`, "present");
  return parent[name];
}

function num(
  parent: Record<string, Json>,
  name: string,
  where: string,
): number {
  const value = field(parent, name, where);
  if (typeof value !== "number" || !Number.isFinite(value)) {
    return fail(`${where}.${name}`, "a number");
  }
  return value;
}

function text(
  parent: Record<string, Json>,
  name: string,
  where: string,
): string {
  const value = field(parent, name, where);
  if (typeof value !== "string") return fail(`${where}.${name}`, "a string");
  return value;
}

function flag(
  parent: Record<string, Json>,
  name: string,
  where: string,
): boolean {
  const value = field(parent, name, where);
  if (typeof value !== "boolean") return fail(`${where}.${name}`, "a boolean");
  return value;
}

function point(value: Json, where: string): Point2 {
  if (
    !Array.isArray(value) ||
    value.length !== 2 ||
    typeof value[0] !== "number" ||
    typeof value[1] !== "number" ||
    !Number.isFinite(value[0]) ||
    !Number.isFinite(value[1])
  ) {
    return fail(where, "a pair of numbers");
  }
  return [value[0], value[1]];
}

function array(value: Json, where: string): Json[] {
  if (!Array.isArray(value)) return fail(where, "a list");
  return value as Json[];
}

function list(
  parent: Record<string, Json>,
  name: string,
  where: string,
): Json[] {
  return array(field(parent, name, where), `${where}.${name}`);
}

function nullableNumber(
  parent: Record<string, Json>,
  name: string,
  where: string,
): number | null {
  return field(parent, name, where) === null ? null : num(parent, name, where);
}

/** Throw unless the timing is in the ranges that watch/model.ts needs:
 *  `stepper` runs a whole number of periods. */
function checkTiming(timing: Timing): void {
  const ranges: [keyof Timing, boolean, string][] = [
    ["period", timing.period > 0, "more than 0"],
    ["amplitude", timing.amplitude > 0, "more than 0"],
    ["bank", timing.bank > 0, "more than 0"],
    [
      "fourthLoop",
      Number.isInteger(timing.fourthLoop / timing.period) &&
        timing.fourthLoop >= timing.period,
      "a whole number of periods",
    ],
  ];
  for (const [name, inRange, wanted] of ranges) {
    if (!inRange) fail(`timing.${name}`, wanted);
  }
}

function readTiming(timing: Record<string, Json>): Timing {
  const read: Timing = {
    period: num(timing, "period", "timing"),
    amplitude: num(timing, "amplitude", "timing"),
    bank: num(timing, "bank", "timing"),
    fourthLoop: num(timing, "fourthLoop", "timing"),
  };
  checkTiming(read);
  return read;
}

/** The escape wheel's tooth, on `wheel`: a shape whose outline does not
 *  cross itself (`escapeOutline` in shapes.ts). */
function readEscapeTooth(json: Json, wheel: Wheel): EscapeTooth {
  const value = record(json, "escapeTooth");
  const read: EscapeTooth = {
    rise: num(value, "rise", "escapeTooth"),
    heel: num(value, "heel", "escapeTooth"),
    chin: point(field(value, "chin", "escapeTooth"), "escapeTooth.chin"),
    foot: num(value, "foot", "escapeTooth"),
    back: num(value, "back", "escapeTooth"),
    backControl: point(
      field(value, "backControl", "escapeTooth"),
      "escapeTooth.backControl",
    ),
  };
  const depth = wheel.outer - wheel.inner;
  if (!(read.rise >= 0 && read.rise < depth)) {
    fail("escapeTooth.rise", "0 or more, and less than the teeth's depth");
  }
  if (!(read.foot >= 0 && read.heel > read.foot && read.back > read.heel)) {
    fail(
      "escapeTooth",
      "the foot behind the locking corner, the heel behind the foot, the back behind the heel",
    );
  }
  const [chinOut, chinBehind] = read.chin;
  if (
    !(chinOut > 0 && chinOut < depth - read.rise) ||
    !(chinBehind >= 0 && chinBehind < read.back)
  ) {
    fail(
      "escapeTooth.chin",
      "below the locking corner and above the root, ahead of the back",
    );
  }
  const [controlOut, controlBehind] = read.backControl;
  if (
    !(controlOut >= 0 && controlOut <= depth) ||
    !(controlBehind >= read.heel && controlBehind <= read.back)
  ) {
    fail(
      "escapeTooth.backControl",
      "within the teeth's depth, from the heel to the back",
    );
  }
  if (!(read.back < 1 + read.foot)) {
    fail("escapeTooth.back", "less than a pitch behind the next tooth's foot");
  }
  return read;
}

function readBankingPins(fork: Record<string, Json>): [Point2, Point2] {
  const pins = list(fork, "bankingPins", "fork").map((entry, index) =>
    point(entry, `fork.bankingPins[${String(index)}]`),
  );
  const [first, second] = pins;
  if (pins.length !== 2 || first === undefined || second === undefined) {
    return fail("fork.bankingPins", "two pins");
  }
  return [first, second];
}

function readStones(
  fork: Record<string, Json>,
): readonly [readonly Point2[], readonly Point2[]] {
  const stones = list(fork, "stones", "fork").map((stone, index) => {
    const where = `fork.stones[${String(index)}]`;
    const corners = array(stone, where);
    if (corners.length < 4) return fail(where, "4 or more points");
    return corners.map((corner, number) =>
      point(corner, `${where}[${String(number)}]`),
    );
  });
  const [exit, entry] = stones;
  if (stones.length !== 2 || exit === undefined || entry === undefined) {
    return fail("fork.stones", "the exit stone and the entry stone");
  }
  return [exit, entry];
}

function readPinion(entry: Record<string, Json>, where: string): DrivingPinion {
  return {
    name: text(entry, "name", where),
    leaves: num(entry, "leaves", where),
    radius: num(entry, "radius", where),
    phase: num(entry, "phase", where),
    step: num(entry, "step", where),
    arbor: point(field(entry, "arbor", where), `${where}.arbor`),
  };
}

function readDrivenWheel(
  entry: Record<string, Json>,
  where: string,
  driver: DrivingPinion,
  pinion: DrivingPinion | null,
): DrivenWheel {
  const arbor = point(field(entry, "arbor", where), `${where}.arbor`);
  if (
    pinion &&
    (pinion.arbor[0] !== arbor[0] || pinion.arbor[1] !== arbor[1])
  ) {
    return fail(`${where}.pinion`, "on its wheel's arbor");
  }
  return {
    name: text(entry, "name", where),
    teeth: num(entry, "teeth", where),
    pitchRadius: num(entry, "pitchRadius", where),
    inner: num(entry, "inner", where),
    outer: num(entry, "outer", where),
    depth: num(entry, "depth", where),
    pitch: num(entry, "pitch", where),
    spokes: num(entry, "spokes", where),
    step: num(entry, "step", where),
    arbor,
    toothPhase: num(entry, "toothPhase", where),
    driver,
    pinion,
  };
}

/** The motion works, linked: the cannon pinion drives the minute wheel,
 *  and the minute pinion the hour wheel. The cannon pinion and the hour
 *  wheel turn about the centre arbor. */
function readMotionWorks(json: Json): MotionWorks {
  const works = record(json, "motionWorks");
  const minuteEntry = record(field(works, "minute", "motionWorks"), "minute");
  const cannon = readPinion(
    record(field(works, "cannon", "motionWorks"), "motionWorks.cannon"),
    "motionWorks.cannon",
  );
  const minutePinion = readPinion(
    record(
      field(minuteEntry, "pinion", "motionWorks.minute"),
      "motionWorks.minute.pinion",
    ),
    "motionWorks.minute.pinion",
  );
  const minute = readDrivenWheel(
    minuteEntry,
    "motionWorks.minute",
    cannon,
    minutePinion,
  );
  const hour = readDrivenWheel(
    record(field(works, "hour", "motionWorks"), "motionWorks.hour"),
    "motionWorks.hour",
    minutePinion,
    null,
  );
  if (hour.arbor[0] !== cannon.arbor[0] || hour.arbor[1] !== cannon.arbor[1]) {
    return fail("motionWorks.hour.arbor", "the cannon pinion's arbor");
  }
  return { cannon, minute, hour };
}

/** Check the JSON and turn its names into objects. */
export function readDesign(json: Json): Design {
  const root = record(json, "the file");
  if (num(root, "format", "the file") !== 1) return fail("format", "1");
  const canvas = record(field(root, "canvas", "the file"), "canvas");
  const timing = record(field(root, "timing", "the file"), "timing");
  const balance = record(field(root, "balance", "the file"), "balance");
  const fork = record(field(root, "fork", "the file"), "fork");
  const caseSizes = record(field(root, "case", "the file"), "case");
  const hands = record(field(root, "hands", "the file"), "hands");

  const drivenNames = new Map<Wheel, string | null>();
  const wheels = list(root, "wheels", "the file").map((entry, index) => {
    const where = `wheels[${String(index)}]`;
    const wheel = record(entry, where);
    const made: Draft<Wheel> = {
      name: text(wheel, "name", where),
      teeth: num(wheel, "teeth", where),
      pitchRadius: num(wheel, "pitchRadius", where),
      inner: num(wheel, "inner", where),
      outer: num(wheel, "outer", where),
      depth: num(wheel, "depth", where),
      pitch: num(wheel, "pitch", where),
      spokes: num(wheel, "spokes", where),
      leaves: num(wheel, "leaves", where),
      pinionRadius: nullableNumber(wheel, "pinionRadius", where),
      step: num(wheel, "step", where),
      arbor: point(field(wheel, "arbor", where), `${where}.arbor`),
      driven: null,
      toothPhase: num(wheel, "toothPhase", where),
      pinionPhase: nullableNumber(wheel, "pinionPhase", where),
    };
    const driven = field(wheel, "driven", where);
    if (driven !== null && typeof driven !== "string") {
      return fail(`${where}.driven`, "a name or null");
    }
    drivenNames.set(made, driven);
    return made;
  });
  const names = wheels.map((wheel) => wheel.name).join(", ");
  if (names !== TRAIN_ORDER.join(", ")) {
    return fail(
      "wheels",
      `the wheels ${TRAIN_ORDER.join(", ")}, in that order`,
    );
  }

  for (const wheel of wheels) {
    const name = drivenNames.get(wheel);
    if (name === null || name === undefined) continue;
    const found = wheels.find((other) => other.name === name);
    if (!found) return fail(`${wheel.name}.driven`, "the name of a wheel");
    wheel.driven = found;
  }
  const stack = list(root, "stack", "the file").map((name) => {
    if (name === "balance") return "balance" as const;
    const found = wheels.find((wheel) => wheel.name === name);
    if (!found) return fail("stack", "wheel names and balance");
    return found;
  });

  return {
    canvas: {
      width: num(canvas, "width", "canvas"),
      height: num(canvas, "height", "canvas"),
    },
    watchCentre: point(field(root, "watchCentre", "the file"), "watchCentre"),
    timing: readTiming(timing),
    wheels,
    train: {
      barrel: at(wheels, 0),
      centre: at(wheels, 1),
      third: at(wheels, 2),
      fourth: at(wheels, 3),
      escape: at(wheels, 4),
    },
    escapeSolid: flag(root, "escapeSolid", "the file"),
    escapePhase: num(root, "escapePhase", "the file"),
    escapeTooth: readEscapeTooth(
      field(root, "escapeTooth", "the file"),
      at(wheels, 4),
    ),
    balance: {
      radius: num(balance, "radius", "balance"),
      arbor: point(field(balance, "arbor", "balance"), "balance.arbor"),
      impulsePinRadius: num(balance, "impulsePinRadius", "balance"),
      pinDirection: num(balance, "pinDirection", "balance"),
      studAngle: num(balance, "studAngle", "balance"),
    },
    fork: {
      pivot: point(field(fork, "pivot", "fork"), "fork.pivot"),
      heading: num(fork, "heading", "fork"),
      outline: list(fork, "outline", "fork").map((entry, index) =>
        point(entry, `fork.outline[${String(index)}]`),
      ),
      stones: readStones(fork),
      aim: point(field(fork, "aim", "fork"), "fork.aim"),
      bankingPins: readBankingPins(fork),
      bankingPinRadius: num(fork, "bankingPinRadius", "fork"),
    },
    stack,
    case: {
      caseRadius: num(caseSizes, "caseRadius", "case"),
      bezelRadius: num(caseSizes, "bezelRadius", "case"),
      ringRadius: num(caseSizes, "ringRadius", "case"),
    },
    hands: {
      hour: num(hands, "hour", "hands"),
      minute: num(hands, "minute", "hands"),
    },
    motionWorks: readMotionWorks(field(root, "motionWorks", "the file")),
  };
}

/** The watch's design, from design.json. */
export const DESIGN: Design = readDesign(designFile);
