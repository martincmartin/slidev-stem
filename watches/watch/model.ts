// The watch's motion: the keyframes of the mechanism, the balance's swing and
// the springs. The springs' formula exists once, here.

import { at, check } from "../webgl/checked.ts";
import { clamp, mix, radians, smoothstep } from "../webgl/math.ts";
import { ribbonGeometry, smoothRing } from "../webgl/mesh.ts";
import type { Point2 } from "../webgl/mesh.ts";
import type { Renderer } from "../webgl/renderer.ts";
import type { Extra, Model } from "../webgl/stage.ts";
import { FADE_SECONDS, TOGETHER_SECONDS } from "../webgl/timeline.ts";
import type { Group, MeshGeometry } from "../webgl/scene.ts";
import { balanceAngle, startBank, windowMiddle } from "./design.ts";
import type { Timing, Wheel } from "./design.ts";
import { ESCAPEMENT, stopTime } from "./escapement.ts";
import type { SlowStop } from "./escapement.ts";
import type { Watch, WatchGroups } from "./generate.ts";
import { LapseClock, speedUpAt } from "./lapse.ts";
import { MainspringClock, runningSpringPose, WOUND } from "./mainspring.ts";
import type { MainspringPose, MainspringStage } from "./mainspring.ts";
import { polar } from "./shapes.ts";

/** The hairspring. Its inner end is on the collet, at `radii[0]`, and turns
 *  with the balance; its outer end is held by the stud at `radii[1]` and
 *  `outerAngle`. At rest it is an Archimedean spiral of `turns` turns. It keeps
 *  its length: as the balance winds it up, its coils draw in toward the collet,
 *  and as the balance lets it out, they spread toward the stud. */
export interface Spring {
  radii: [number, number];
  /** Turns at rest (swing 0). */
  turns: number;
  /** Degrees: where the outer end is held. */
  outerAngle: number;
}

/** The spring's radii and turns, as the 2D drawing had them. */
export const SPRING_RADII: [number, number] = [8, 38];
export const SPRING_TURNS = 3.25;
/** The mainspring's turns at rest: enough that one more turn of wind keeps
 *  its length with the coils drawn in (`springPoints`' spread, MAX_SPREAD). */
export const MAINSPRING_TURNS = 5;
/** At most 0.011 px from the curve at the cover's scale. */
const SPRING_POINTS = 480;
/** The spread's limit: its coils cross or double back beyond it. */
const MAX_SPREAD = 0.95;

/** The spring's points about the balance's arbor, at the balance's angle
 *  `swing` (degrees). The radius goes from the inner to the outer radius as
 *  r = inner + (outer - inner) (u + k u (1 - u)), where u goes from 0 to 1
 *  along the angle. k is the spread: 0 at rest; below 0 the coils draw in,
 *  above 0 they spread out. It is chosen so that the length is the rest
 *  length. */
export function springPoints(spring: Spring, swing: number): Point2[] {
  const innerAngle = spring.outerAngle - 360 * spring.turns + swing;
  const turns = spiralTurns(spring, innerAngle);
  const length = (spread: number): number =>
    spiralLength(spring, turns, spread);
  const target = spiralLength(
    spring,
    spiralTurns(spring, spring.outerAngle - 360 * spring.turns),
    0,
  );
  // the length grows with the spread: bisect
  let low = -MAX_SPREAD;
  let high = MAX_SPREAD;
  if (length(low) > target || length(high) < target) {
    throw new Error(
      `the spring cannot keep its length at swing ${String(swing)}`,
    );
  }
  for (let step = 0; step < 40; step++) {
    const middle = (low + high) / 2;
    if (length(middle) < target) low = middle;
    else high = middle;
  }
  return spiralPoints(spring, innerAngle, (low + high) / 2);
}

/** The mainspring's points about the barrel arbor, with the arbor at
 *  `arbor` degrees and the spring wound `wind` degrees: its inner end turns
 *  with the arbor, and its outer end is `wind` degrees ahead of it. Its
 *  length is the rest length, as the hairspring's is. */
export function mainspringPoints(
  spring: Spring,
  arbor: number,
  wind: number,
): Point2[] {
  return springPoints(
    { ...spring, outerAngle: spring.outerAngle + arbor + wind },
    -wind,
  );
}

/** The spiral's point `index` of SPRING_POINTS. */
function spiralPoint(
  spring: Spring,
  innerAngle: number,
  spread: number,
  index: number,
): Point2 {
  const [innerRadius, outerRadius] = spring.radii;
  const fraction = index / (SPRING_POINTS - 1);
  const shaped = fraction + spread * fraction * (1 - fraction);
  return polar(
    innerRadius + shaped * (outerRadius - innerRadius),
    innerAngle + fraction * (spring.outerAngle - innerAngle),
  );
}

function spiralPoints(
  spring: Spring,
  innerAngle: number,
  spread: number,
): Point2[] {
  return Array.from({ length: SPRING_POINTS }, (_, index) =>
    spiralPoint(spring, innerAngle, spread, index),
  );
}

/** The cosine and the sine of each of the spiral's points' angles, as
 *  `polar` turns them: the spread changes only the radii. */
interface SpiralTurns {
  readonly cosines: Float64Array;
  readonly sines: Float64Array;
}

function spiralTurns(spring: Spring, innerAngle: number): SpiralTurns {
  const cosines = new Float64Array(SPRING_POINTS);
  const sines = new Float64Array(SPRING_POINTS);
  for (let index = 0; index < SPRING_POINTS; index++) {
    const fraction = index / (SPRING_POINTS - 1);
    const theta = radians(
      innerAngle + fraction * (spring.outerAngle - innerAngle),
    );
    cosines[index] = Math.cos(theta);
    sines[index] = Math.sin(theta);
  }
  return { cosines, sines };
}

/** The length of `spiralPoints`' polyline, with no points made: the
 *  bisection measures it 43 times for each spring drawn. */
function spiralLength(
  spring: Spring,
  { cosines, sines }: SpiralTurns,
  spread: number,
): number {
  const [innerRadius, outerRadius] = spring.radii;
  let length = 0;
  let [x0, y0] = [0, 0];
  for (let index = 0; index < SPRING_POINTS; index++) {
    const fraction = index / (SPRING_POINTS - 1);
    const shaped = fraction + spread * fraction * (1 - fraction);
    const radius = innerRadius + shaped * (outerRadius - innerRadius);
    // as `polar`, about the origin
    const x = 0 + radius * (cosines[index] ?? 0);
    const y = 0 + radius * (sines[index] ?? 0);
    if (index > 0) length += Math.hypot(x - x0, y - y0);
    [x0, y0] = [x, y];
  }
  return length;
}

// ---- the mechanism's keyframes ----------------------------------------------
// The 2D drawing played SMIL: each part's angle is linear between keyframes,
// repeated for ever, with each repeat starting where the last one ended (if
// `accumulate`). The escapement moves at a beat a second, tick and tock.

/** A rotation's keyframes, as SMIL plays them. */
export interface Keyframes {
  values: number[];
  /** From 0 to 1, one for each value. */
  keyTimes: number[];
  /** s. */
  duration: number;
  accumulate: boolean;
}

/** A strike of a tooth of the escape wheel on a pallet stone: when the wheel
 *  lands, after its drop. This makes the tick and the tock. */
export interface StrikeTime {
  /** Mechanism time, s. */
  time: number;
  /** Which of the period's two tick windows: 0 or 1. */
  window: number;
}

/** The strikes after mechanism time `from` and up to `to` (s), in order;
 *  none if `to` is not after `from`. */
export function strikesBetween(
  timing: Timing,
  from: number,
  to: number,
): StrikeTime[] {
  const strikes = ESCAPEMENT.ticks.map((tick) => tick.strike * timing.period);
  const found: StrikeTime[] = [];
  for (
    let period = Math.floor(from / timing.period);
    period * timing.period <= to;
    period++
  ) {
    strikes.forEach((strike, window) => {
      const time = period * timing.period + strike;
      if (time > from && time <= to) found.push({ time, window });
    });
  }
  return found;
}

/** A part of the train, which turns `step` degrees at each beat and holds
 *  still between beats, over `duration` seconds: a whole number of periods.
 *  In each tick it turns as the escape wheel does (`Tick.beats`): still while
 *  the fork unlocks it, with the stone in the impulse, then free in the drop. */
export function stepper(
  timing: Timing,
  duration: number,
  step: number,
  accumulate: boolean,
): Keyframes {
  const periods = duration / timing.period;
  check(
    Number.isInteger(periods) && periods >= 1,
    `${String(duration)} s is not a whole number of ${String(timing.period)} s periods`,
  );
  const keyTimes = [0];
  const values = [0];
  let angle = 0;
  for (let period = 0; period < periods; period++) {
    for (const tick of ESCAPEMENT.ticks) {
      for (const [time, turned] of tick.beats) {
        keyTimes.push((period + time) / periods);
        values.push(angle + step * turned);
      }
      angle += step;
    }
  }
  return {
    values: [...values, angle],
    keyTimes: [...keyTimes, 1],
    duration,
    accumulate,
  };
}

/** The fork turns from one bank to the other in each tick (`Tick.fork`):
 *  in the first from -bank to +bank, in the second back. */
function forkTurns(timing: Timing): Keyframes {
  const { bank } = timing;
  const keyTimes = [0];
  const values = [startBank(0, bank)];
  ESCAPEMENT.ticks.forEach((tick, window) => {
    const from = startBank(window === 0 ? 0 : 1, bank);
    for (const [time, turned] of tick.fork) {
      keyTimes.push(time);
      values.push(mix(from, -from, turned));
    }
  });
  return {
    values: [...values, startBank(0, bank)],
    keyTimes: [...keyTimes, 1],
    duration: timing.period,
    accumulate: false,
  };
}

/** The angle at mechanism time `time` (s): linear between keyframes. */
export function angleAt(keyframes: Keyframes, time: number): number {
  const repeat = Math.floor(time / keyframes.duration);
  const fraction = time / keyframes.duration - repeat;
  let index = 0;
  while (
    index < keyframes.keyTimes.length - 2 &&
    at(keyframes.keyTimes, index + 1) <= fraction
  ) {
    index++;
  }
  const span =
    at(keyframes.keyTimes, index + 1) - at(keyframes.keyTimes, index);
  const along =
    span > 0 ? (fraction - at(keyframes.keyTimes, index)) / span : 1;
  const start = at(keyframes.values, index);
  const value =
    start + (at(keyframes.values, index + 1) - start) * clamp(along);
  return keyframes.accumulate
    ? repeat * at(keyframes.values, keyframes.values.length - 1) + value
    : value;
}

// ---- the matrices -----------------------------------------------------------
/** A 4 x 4 matrix, column-major, for a turn by `degrees` about z, after a
 *  move to (x, y). */
function turnAt(x: number, y: number, degrees: number): Float32Array {
  const cosine = Math.cos(radians(degrees));
  const sine = Math.sin(radians(degrees));
  return Float32Array.from([
    cosine,
    sine,
    0,
    0,
    -sine,
    cosine,
    0,
    0,
    0,
    0,
    1,
    0,
    x,
    y,
    0,
    1,
  ]);
}

/** Where the escape wheel's hand and its ghost are, in beats of the escape
 *  wheel from 12 o'clock (docs/watch.md, "The hand on the escape wheel"). */
export interface EscapeHandBeats {
  readonly hand: number;
  readonly ghost: number;
}

/** The escape wheel's hand and its ghost with the train at `beats`: both
 *  pointed at 12 with the train at `up`, and the ghost has turned at half
 *  the hand's speed since. So the ghost goes as far in two beats as the hand
 *  in one: where a hand that turns once a minute would be. */
export function escapeHandBeats(beats: number, up: number): EscapeHandBeats {
  return { hand: beats - up, ghost: (beats - up) / 2 };
}

/** The watch's motion at a mechanism time. The train (the wheels and the
 *  hands) turns with one position, in beats: each of its groups turns its own
 *  degrees a beat. The mechanism steps it one beat at each tick (`beats`); a
 *  `TrainClock` can give another position. */
export class Motion {
  private readonly watch: Watch;
  /** The train's position at a mechanism time, in beats. */
  private readonly beat: Keyframes;
  /** Degrees a beat, of each group that the train turns. */
  private readonly steps = new Map<Group, number>();
  private readonly forkTurning: Keyframes;
  /** The springs' geometry at the last few swings and poses, the most
   *  recent first, so that one that comes again is not computed again, and
   *  gives the renderer the same object, which it does not upload again
   *  (`Renderer.updateMesh`). */
  private readonly springs: { swing: number; geometry: MeshGeometry }[] = [];
  private readonly mainsprings: {
    arbor: number;
    wind: number;
    geometry: MeshGeometry;
  }[] = [];

  constructor(watch: Watch) {
    this.watch = watch;
    const { design, groups } = watch;
    const { timing } = design;
    this.beat = stepper(timing, timing.period, 1, true);
    for (const wheel of design.wheels) {
      this.steps.set(wheelGroup(groups, wheel), wheel.step);
    }
    this.steps.set(groups.oneStep, watch.oneStep.step);
    const { centre, fourth } = design.train;
    // the seconds hand is on the fourth wheel's arbor
    this.steps.set(groups.seconds, fourth.step);
    // the hour wheel carries the hour hand
    this.steps.set(groups.hour, design.motionWorks.hour.step);
    this.steps.set(groups.hourWheel, design.motionWorks.hour.step);
    this.steps.set(groups.minuteWheel, design.motionWorks.minute.step);
    this.steps.set(groups.oneStepHour, watch.oneStepHour.step);
    this.steps.set(groups.minute, centre.step);
    this.forkTurning = forkTurns(timing);
  }

  /** The train's position at mechanism time `time`, in beats: a whole number
   *  while the escape wheel is locked, and between two while it steps. */
  beats(time: number): number {
    return angleAt(this.beat, time);
  }

  /** The pallet fork's angle at mechanism time `time`, in degrees. */
  forkAngle(time: number): number {
    return angleAt(this.forkTurning, time);
  }

  /** The world matrix of every group at mechanism time `time`, with the
   *  balance at `swing` degrees, the train at `beats`, the barrel arbor at
   *  `arbor` degrees, and the escape wheel's hand and its ghost at
   *  `escapeHand` (`escapeHandBeats`; by default, they turn with the escape
   *  wheel). */
  matrices(
    time: number,
    swing: number,
    beats = this.beats(time),
    arbor = 0,
    escapeHand: EscapeHandBeats = { hand: beats, ghost: beats },
  ): Map<Group, Float32Array> {
    const { design, groups } = this.watch;
    const [centreX, centreY] = design.watchCentre;
    const result = new Map<Group, Float32Array>();
    result.set(groups.root, turnAt(centreX, centreY, 0));
    const place = (group: Group, arbor: Point2, angle: number): void => {
      result.set(group, turnAt(centreX + arbor[0], centreY + arbor[1], angle));
    };
    const turned = (group: Group): number => {
      const step = this.steps.get(group);
      if (step === undefined) throw new Error(`${group.name} has no step`);
      return step * beats;
    };
    for (const wheel of design.wheels) {
      const group = wheelGroup(groups, wheel);
      place(group, wheel.arbor, turned(group));
    }
    place(groups.oneStep, this.watch.oneStep.arbor, turned(groups.oneStep));
    const { barrel } = design.train;
    place(groups.barrelArbor, barrel.arbor, arbor);
    place(groups.mainspring, barrel.arbor, 0);
    place(groups.balance, design.balance.arbor, swing);
    place(groups.springBase, design.balance.arbor, 0);
    place(groups.fork, design.fork.pivot, this.forkAngle(time));
    const { centre, fourth, escape } = design.train;
    place(groups.escapeHand, escape.arbor, escape.step * escapeHand.hand);
    place(groups.escapeGhost, escape.arbor, escape.step * escapeHand.ghost);
    place(groups.seconds, fourth.arbor, turned(groups.seconds));
    place(groups.hour, centre.arbor, turned(groups.hour));
    place(groups.hourWheel, centre.arbor, turned(groups.hourWheel));
    place(
      groups.minuteWheel,
      design.motionWorks.minute.arbor,
      turned(groups.minuteWheel),
    );
    place(
      groups.oneStepHour,
      this.watch.oneStepHour.arbor,
      turned(groups.oneStepHour),
    );
    place(groups.minute, centre.arbor, turned(groups.minute));
    return result;
  }

  /** The barrel's angle, in degrees, after `beats` of the train. */
  barrelAngle(beats: number): number {
    return this.watch.design.train.barrel.step * beats;
  }

  /** The spring's geometry with the balance at `swing` degrees. */
  springGeometry(swing: number): MeshGeometry {
    const kept = recent(this.springs, (each) => each.swing === swing);
    if (kept) return kept.geometry;
    const style = at(this.watch.spring.lines, 0).style;
    const geometry = ribbonGeometry(
      smoothRing(springPoints(this.watch.springShape, swing), style, false),
      this.watch.springHeights.bottom,
      this.watch.springHeights.top,
    );
    remember(this.springs, { swing, geometry });
    return geometry;
  }

  /** The mainspring's geometry in a pose of the Mainspring slide's story. */
  mainspringGeometry(pose: MainspringPose): MeshGeometry {
    const { arbor, wind } = pose;
    const kept = recent(
      this.mainsprings,
      (each) => each.arbor === arbor && each.wind === wind,
    );
    if (kept) return kept.geometry;
    const { mainspring, mainspringShape, mainspringHeights } = this.watch;
    const style = at(mainspring.lines, 0).style;
    const geometry = ribbonGeometry(
      smoothRing(mainspringPoints(mainspringShape, arbor, wind), style, false),
      mainspringHeights.bottom,
      mainspringHeights.top,
    );
    remember(this.mainsprings, { arbor, wind, geometry });
    return geometry;
  }
}

/** Swings and poses whose springs a Motion keeps: one for each view near the
 *  screen at once (webgl/shared.ts), and some to spare. */
const RECENT_SPRINGS = 4;

/** The entry of `list` that `matches`, moved to the front; or undefined. */
function recent<Entry>(
  list: Entry[],
  matches: (entry: Entry) => boolean,
): Entry | undefined {
  const index = list.findIndex(matches);
  const found = list[index];
  if (found === undefined) return undefined;
  list.splice(index, 1);
  list.unshift(found);
  return found;
}

/** Put `entry` at the front of `list`, and drop the oldest past
 *  RECENT_SPRINGS. */
function remember<Entry>(list: Entry[], entry: Entry): void {
  list.unshift(entry);
  list.length = Math.min(list.length, RECENT_SPRINGS);
}

/** One Motion for each watch: the models of the views that share a renderer
 *  (webgl/shared.ts) then share its springs' geometry, and a view at rest
 *  does not upload the springs again for each other view. */
const motions = new WeakMap<Watch, Motion>();

function motionOf(watch: Watch): Motion {
  let motion = motions.get(watch);
  if (!motion) {
    motion = new Motion(watch);
    motions.set(watch, motion);
  }
  return motion;
}

function wheelGroup(groups: WatchGroups, wheel: Wheel): Group {
  const found = groups.wheels.get(wheel);
  if (!found) throw new Error(`no group for the ${wheel.name} wheel`);
  return found;
}

// ---- the balance's clock ----------------------------------------------------
// The balance swings as q = A cos(2 pi t / T). To settle, it waits for the
// next extreme (|q| = A, where it is still), then goes to rest (q = 0) as
//   q = q_e (1 - s(u)),  s(u) = 3u^2 - 2u^3,  u = (t - t_e) / D,
// with D = sqrt(6) / omega = 0.78 s for T = 2 s. Its angle, speed and
// acceleration at t_e are those of the free swing, and its speed is 0 at the
// end (planning task, section 10.1: the other curves have a jump in one of
// the three). To resume: a cubic from where it is, at the speed it has, on to
// the opposite extreme, still, in D; then the free swing. From rest, that
// cubic is the settle mirrored, and it meets the free swing with no jump in
// acceleration either.
//
// The rest of the mechanism follows the balance, by the mechanism time at
// which the free swing has the balance's angle: tau = t_e + arccos(q / q_e) /
// omega. So the train stops when the balance stops, where the running
// escapement is as the balance passes its centre, and it only runs forward.
//
// BY HAND. With the balance away, a hand holds the fork and rocks it
// (docs/watch.md, "The fork, rocked by hand"). Held, the mechanism's time
// stands between two tick windows: the fork is at a bank, and a tooth is on a
// stone. A rock moves the time through the next tick window, eased: the fork
// and the train move as the running watch moves them. Each move by hand takes
// ROCK_SECONDS.
// The time between two windows moves nothing that shows, so a move by hand
// starts at the next window's start. To rest, the time moves on to the middle
// of the next window, where the running balance passes its centre, while the
// balance fades in; from rest, it moves on to that window's end, while the
// balance fades out. While the hand holds the fork, the balance is away, but
// its angle is the running watch's at the mechanism's time: so it fades in
// as it comes to rest, its jewel pushing the fork, and never shows inside the
// fork.
//
// Times: `now` in ms (performance.now()); mechanism time in s.

/** s: a move of the fork by hand: a rock, from a tick window's start to its
 *  end, or a turn to or from where it is at rest. At the mechanism's own
 *  speed a window takes about 0.12 s: a snap, too fast to follow. */
export const ROCK_SECONDS = 0.6;

// SLOW MOTION. A slide can play a tick slowly, to show which part pushes
// which (`watchSlow`; docs/watch.md, "The Keeps Swinging slide"). A stop is a moment
// of the first tick window (`stopTime`); a step plays the mechanism's time
// on to the next time that the stop comes, at 1/SLOW_MOTION.factor, and
// holds it there, with the balance where the running watch has it. If that
// is farther than `reach` (a step back, or a jump), the time cuts to it: the
// fork and the balance stand as they did a period earlier, and the wheel a
// tooth on, so the time still only goes forward. The run plays every tick
// at 1/factor and the free swing between them at `fast`, with eased changes of
// speed (`RunTable`).

/** The slow motion's numbers. Times in s of mechanism time; `factor` and
 *  `fast` in s of the screen for a second of mechanism time. */
export interface SlowSettings {
  /** In a tick: 50 times slower than the watch. */
  readonly factor: number;
  /** In the run's free swing between two ticks. */
  readonly fast: number;
  /** The run is slow this far outside each tick window. */
  readonly margin: number;
  /** s of the screen: the run's speed eases from slow to fast over this,
   *  evenly in the logarithm, and back. */
  readonly ramp: number;
  /** A step plays at most this far ahead; farther, it cuts. */
  readonly reach: number;
}

export const SLOW_MOTION: SlowSettings = Object.freeze({
  factor: 50,
  fast: 1,
  margin: 0.02,
  ramp: 1,
  reach: 0.25,
});

/** Slow motion of a tick: a stop, or the run. */
export type SlowMotion = SlowStop | "run";

/** The run's clock: the screen's time against the mechanism's, over one
 *  period, as a table, so that a frame finds its mechanism time by a search,
 *  and any start time gives the same motion. Each slow span (a tick window
 *  and `margin` on each side) plays at 1/`factor`. Between two, the speed
 *  eases up to 1/`fast` over `ramp` s of the screen, evenly in the logarithm
 *  as the time-lapse's changes do (`speedUpAt` in watch/lapse.ts), holds,
 *  and eases down the same way to the next span. A gap too short for two
 *  whole ramps gets two shorter ones. */
class RunTable {
  private readonly period: number;
  /** Mechanism time (s) where the table starts: the first slow span's. */
  private readonly origin: number;
  /** At each sample, s of the mechanism and of the screen from the start:
   *  both rise. Between two samples the speed is constant. */
  private readonly times: number[] = [0];
  private readonly screens: number[] = [0];

  constructor(period: number, settings: SlowSettings, steps = 64) {
    this.period = period;
    const spans = ESCAPEMENT.ticks
      .map((tick): [number, number] => [
        tick.start * period - settings.margin,
        tick.end * period + settings.margin,
      ])
      .sort(([one], [other]) => one - other);
    const [first] = spans;
    if (first === undefined) throw new Error("the run needs a tick window");
    this.origin = first[0];
    const add = (mechanism: number, screen: number): void => {
      this.times.push((this.times.at(-1) ?? 0) + mechanism);
      this.screens.push((this.screens.at(-1) ?? 0) + screen);
    };
    /** Mechanism s in each step of a ramp of `seconds` of the screen. */
    const ramp = (seconds: number): number[] =>
      Array.from(
        { length: steps },
        (_, index) =>
          (speedUpAt(
            1 / settings.factor,
            1 / settings.fast,
            (index + 0.5) / steps,
          ) *
            seconds) /
          steps,
      );
    const sum = (values: readonly number[]): number =>
      values.reduce((total, value) => total + value, 0);
    const whole = sum(ramp(settings.ramp));
    spans.forEach(([start, end], index) => {
      add(end - start, (end - start) * settings.factor);
      const next = spans[index + 1]?.[0] ?? first[0] + period;
      const gap = next - end;
      check(gap > 0, "the run's slow spans overlap");
      const seconds = settings.ramp * Math.min(1, gap / (2 * whole));
      const up = ramp(seconds);
      for (const mechanism of up) add(mechanism, seconds / steps);
      const held = gap - 2 * sum(up);
      if (held > 0) add(held, held * settings.fast);
      for (const mechanism of up.toReversed()) add(mechanism, seconds / steps);
    });
  }

  /** s of the screen for a period. */
  private get periodShown(): number {
    return this.screens.at(-1) ?? 0;
  }

  /** The sample before `value` in `values` (rising), and the share of the
   *  way to the next. */
  private static place(
    values: readonly number[],
    value: number,
  ): { index: number; share: number } {
    let low = 0;
    let high = values.length - 1;
    while (high - low > 1) {
      const middle = (low + high) >> 1;
      if ((values[middle] ?? 0) <= value) low = middle;
      else high = middle;
    }
    const before = values[low] ?? 0;
    const after = values[high] ?? before;
    return {
      index: low,
      share: after > before ? (value - before) / (after - before) : 0,
    };
  }

  /** Mechanism time `time` as whole periods from the origin, and the rest. */
  private inPeriod(time: number): { periods: number; rest: number } {
    const since = time - this.origin;
    const periods = Math.floor(since / this.period);
    return { periods, rest: since - periods * this.period };
  }

  /** s of the screen for a second of the mechanism, at mechanism time
   *  `time`. */
  rateAt(time: number): number {
    const { index } = RunTable.place(this.times, this.inPeriod(time).rest);
    const screen = (this.screens[index + 1] ?? 0) - (this.screens[index] ?? 0);
    const mechanism = (this.times[index + 1] ?? 0) - (this.times[index] ?? 0);
    return screen / mechanism;
  }

  /** s of the screen from the origin to mechanism time `time`. */
  shownAt(time: number): number {
    const { periods, rest } = this.inPeriod(time);
    const { index, share } = RunTable.place(this.times, rest);
    const before = this.screens[index] ?? 0;
    const after = this.screens[index + 1] ?? before;
    return periods * this.periodShown + before + (after - before) * share;
  }

  /** The mechanism's time (s) that `shown` s of the screen reach. */
  timeAt(shown: number): number {
    const periods = Math.floor(shown / this.periodShown);
    const rest = shown - periods * this.periodShown;
    const { index, share } = RunTable.place(this.screens, rest);
    const before = this.times[index] ?? 0;
    const after = this.times[index + 1] ?? before;
    return (
      this.origin + periods * this.period + before + (after - before) * share
    );
  }
}

/** A tick window in mechanism time (s): the fork leaves one bank at
 *  `start`, and reaches the other at `end`. At `middle` the balance passes
 *  its centre: a balance at rest shows as it does then. */
interface TickWindow {
  start: number;
  middle: number;
  end: number;
}

/** The cubic from `from` at `speed` (per unit of u) to `to`, still, at u =
 *  1. */
function hermite(from: number, speed: number, to: number, u: number): number {
  const cube = u * u * u;
  const square = u * u;
  return (
    (2 * cube - 3 * square + 1) * from +
    (cube - 2 * square + u) * speed +
    (3 * square - 2 * cube) * to
  );
}

/** Mechanism time `from` (s) at `anchor` (ms): the free swing. */
interface Free {
  kind: "free";
  anchor: number;
  from: number;
}
/** A settle was asked for: the free swing goes on to `extreme` (s). */
interface Waiting {
  kind: "waiting";
  anchor: number;
  from: number;
  extreme: number;
}
interface Settling {
  kind: "settling";
  /** ms. */
  start: number;
  extreme: number;
  /** The angle at the extreme. */
  from: number;
}
interface Rest {
  kind: "rest";
  extreme: number;
}
/** From where the balance is, on to the opposite extreme. */
interface Resuming {
  kind: "resuming";
  start: number;
  extreme: number;
  from: number;
  /** Degrees per second. */
  speed: number;
  /** Settle again from the opposite extreme. */
  settleAfter: boolean;
}
/** Held by hand, with the balance away: the mechanism's time stands at
 *  `time`, between two tick windows, or at the end of one. */
interface Held {
  kind: "held";
  time: number;
}
/** Moved by hand: the mechanism's time eases from `from` to `to`, from
 *  `start` (ms), in ROCK_SECONDS. Then it is held there, or at rest (`rest`:
 *  `to` is the middle of a tick window, where the balance passes its centre). */
interface Rocking {
  kind: "rocking";
  start: number;
  from: number;
  to: number;
  then: "held" | "rest";
  /** A rock from one held click to the next: the balance is away and does
   *  not show, so its angle stands, and the hairspring is not drawn again
   *  at each frame. It moves on, unseen, when the rock ends. */
  away: boolean;
}
/** Slow motion that plays the mechanism's time from `from` at `start` (ms)
 *  to `to`, at 1/SLOW_MOTION.factor, then stands there. The balance shows,
 *  where the running watch has it. */
interface Slowing {
  kind: "slowing";
  start: number;
  from: number;
  to: number;
}
/** Slow motion that stands at mechanism time `time`, the balance with it. */
interface Paused {
  kind: "paused";
  time: number;
}
/** The run: from mechanism time `from` at `anchor` (ms), on the run's clock
 *  (`RunTable`). */
interface Running {
  kind: "running";
  anchor: number;
  from: number;
}
type Mode =
  | Free
  | Waiting
  | Settling
  | Rest
  | Resuming
  | Held
  | Rocking
  | Slowing
  | Paused
  | Running;

export class BalanceClock {
  private readonly timing: Timing;
  readonly period: number;
  /** D: how long a settle or a resume takes. */
  readonly settleSeconds: number;
  mode: Mode;
  /** The run's clock, made the first time that a run needs it. */
  private runTable: RunTable | null = null;

  constructor(timing: Timing, now: number) {
    this.timing = timing;
    this.period = timing.period;
    this.settleSeconds = Math.sqrt(6) / ((2 * Math.PI) / timing.period);
    this.mode = { kind: "free", anchor: now, from: 0 };
  }

  private get run(): RunTable {
    this.runTable ??= new RunTable(this.period, SLOW_MOTION);
    return this.runTable;
  }

  /** The first tick window that ends after mechanism time `time` (s). Its
   *  middle is a quarter period after an extreme: the balance's centre. */
  windowAfter(time: number): TickWindow {
    const first = Math.floor(time / this.period);
    for (const period of [first, first + 1]) {
      for (const [index, { start, end }] of ESCAPEMENT.ticks.entries()) {
        const window = {
          start: (period + start) * this.period,
          middle: (period + windowMiddle(index === 0 ? 0 : 1)) * this.period,
          end: (period + end) * this.period,
        };
        if (window.end > time) return window;
      }
    }
    throw new Error(`no tick window after ${String(time)} s`);
  }

  /** A move by hand from mechanism time `time` (s) at `now`: to the end of
   *  the next tick window (`then: "held"`), or to its middle (`"rest"`). It
   *  starts at the window's start: the time between two
   *  windows moves nothing that shows while the balance is away. */
  private byHand(
    now: number,
    time: number,
    then: Rocking["then"],
    away = false,
  ): Rocking {
    const window = this.windowAfter(time);
    const target =
      then === "rest" && time >= window.middle
        ? this.windowAfter(window.end)
        : window;
    return {
      kind: "rocking",
      start: now,
      from: Math.max(time, target.start),
      to: then === "rest" ? target.middle : target.end,
      then,
      away,
    };
  }

  swingAt(time: number): number {
    return balanceAngle(this.timing, time);
  }

  /** Move the mode on to `now`: a wait that reached its extreme, a settle or a
   *  resume that ended. The boundary times are exact, so a late frame lands on
   *  the right curve and never beyond it. */
  private advance(now: number): void {
    const milliseconds = this.settleSeconds * 1000;
    if (this.mode.kind === "waiting") {
      const { anchor, from, extreme } = this.mode;
      const reached = anchor + (extreme - from) * 1000;
      if (now >= reached) {
        this.mode = {
          kind: "settling",
          start: reached,
          extreme,
          from: this.swingAt(extreme),
        };
      }
    }
    if (
      this.mode.kind === "settling" &&
      now >= this.mode.start + milliseconds
    ) {
      this.mode = { kind: "rest", extreme: this.mode.extreme };
    }
    if (
      this.mode.kind === "resuming" &&
      now >= this.mode.start + milliseconds
    ) {
      const { start, extreme, settleAfter } = this.mode;
      const opposite = extreme + this.period / 2;
      this.mode = settleAfter
        ? {
            kind: "settling",
            start: start + milliseconds,
            extreme: opposite,
            from: this.swingAt(opposite),
          }
        : { kind: "free", anchor: start + milliseconds, from: opposite };
      this.advance(now);
    }
    if (this.mode.kind === "slowing" && now >= this.slowEnd(this.mode)) {
      this.mode = { kind: "paused", time: this.mode.to };
    }
    if (
      this.mode.kind === "rocking" &&
      now >= this.mode.start + ROCK_SECONDS * 1000
    ) {
      const { to, then } = this.mode;
      this.mode =
        then === "held"
          ? { kind: "held", time: to }
          : { kind: "rest", extreme: to - this.period / 4 };
    }
  }

  /** The mechanism's time, which drives the train. */
  time(now: number): number {
    this.advance(now);
    const mode = this.mode;
    if (mode.kind === "free" || mode.kind === "waiting") {
      return mode.from + (now - mode.anchor) / 1000;
    }
    if (mode.kind === "held" || mode.kind === "paused") return mode.time;
    if (mode.kind === "slowing") {
      const played = (now - mode.start) / 1000 / SLOW_MOTION.factor;
      return Math.min(mode.to, mode.from + played);
    }
    if (mode.kind === "running") {
      const run = this.run;
      return run.timeAt(run.shownAt(mode.from) + (now - mode.anchor) / 1000);
    }
    if (mode.kind === "rocking") {
      const share = Math.min(1, (now - mode.start) / (ROCK_SECONDS * 1000));
      return mode.from + (mode.to - mode.from) * smoothstep(share);
    }
    const ratio = Math.min(
      1,
      Math.max(-1, this.angle(now) / this.swingAt(mode.extreme)),
    );
    return mode.extreme + (Math.acos(ratio) * this.period) / (2 * Math.PI);
  }

  /** The balance's angle (degrees). */
  angle(now: number): number {
    this.advance(now);
    const mode = this.mode;
    const fraction = (start: number): number =>
      Math.min(1, (now - start) / (this.settleSeconds * 1000));
    switch (mode.kind) {
      case "free":
      case "waiting":
        return this.swingAt(this.time(now));
      case "settling":
        return mode.from * (1 - smoothstep(fraction(mode.start)));
      case "rest":
        return 0;
      // held by hand, the balance is away: it is where the running watch
      // has it at the mechanism's time, so it fades in, and out, with the
      // jewel in the notch, never in the fork
      case "held":
        return this.swingAt(mode.time);
      // slow motion shows the balance where the running watch has it
      case "slowing":
      case "paused":
      case "running":
        return this.swingAt(this.time(now));
      case "rocking":
        return this.swingAt(mode.away ? mode.from : this.time(now));
      case "resuming":
        return hermite(
          mode.from,
          mode.speed * this.settleSeconds,
          this.swingAt(mode.extreme + this.period / 2),
          fraction(mode.start),
        );
    }
  }

  /** Degrees per second, while settling (the only mode that moves and that a
   *  resume can start in). */
  private settlingSpeed(now: number): number {
    if (this.mode.kind !== "settling") return 0;
    const share = Math.min(
      1,
      (now - this.mode.start) / (this.settleSeconds * 1000),
    );
    return (-this.mode.from * 6 * share * (1 - share)) / this.settleSeconds;
  }

  /** The mechanism's time (s) of the first extreme at or after `time`:
   *  they come every half period. */
  nextExtreme(time: number): number {
    const half = this.period / 2;
    return Math.ceil(time / half) * half;
  }

  /** Wait for the next extreme, then settle. Held by hand: the fork turns to
   *  where it is at rest as the balance starts to fade in at rest. */
  settle(now: number): void {
    this.advance(now);
    if (
      this.mode.kind === "slowing" ||
      this.mode.kind === "paused" ||
      this.mode.kind === "running"
    ) {
      this.resume(now);
    }
    const mode = this.mode;
    if (mode.kind === "free") {
      const extreme = this.nextExtreme(this.time(now));
      this.mode = {
        kind: "waiting",
        anchor: mode.anchor,
        from: mode.from,
        extreme,
      };
    } else if (mode.kind === "resuming") {
      mode.settleAfter = true; // going to the opposite extreme: settle from there
    } else if (
      mode.kind === "held" ||
      (mode.kind === "rocking" && mode.then === "held")
    ) {
      this.mode = this.byHand(now, this.time(now), "rest");
    }
  }

  /** Hold the fork by hand, with the balance away. From a swing: at once
   *  between two tick windows, or at the end of the window that runs. From
   *  rest: on to the end of its window, as the balance starts to fade out. */
  hold(now: number): void {
    this.advance(now);
    const mode = this.mode;
    if (mode.kind === "held") return;
    if (mode.kind === "rocking" && mode.then === "held") return;
    const time = this.time(now);
    if (mode.kind === "free" || mode.kind === "waiting") {
      const window = this.windowAfter(time);
      this.mode =
        time <= window.start
          ? { kind: "held", time }
          : this.byHand(now, time, "held");
    } else this.mode = this.byHand(now, time, "held");
  }

  /** Rock the held fork to its other bank, in ROCK_SECONDS, or `atOnce`. A
   *  rock that runs ends at once first. Not held: hold it. */
  rock(now: number, atOnce = false): void {
    this.advance(now);
    const mode = this.mode;
    if (mode.kind === "rocking" && mode.then === "held") {
      this.mode = { kind: "held", time: mode.to };
    }
    if (this.mode.kind !== "held") {
      this.hold(now);
      return;
    }
    const rock = this.byHand(now, this.mode.time, "held", true);
    this.mode = atOnce ? { kind: "held", time: rock.to } : rock;
  }

  /** s of the mechanism for a second of the screen, at `now`: below 1 in
   *  slow motion, also at a stop, which is a moment of the slow motion; else
   *  1. */
  speed(now: number): number {
    this.advance(now);
    const mode = this.mode;
    if (mode.kind === "slowing" || mode.kind === "paused") {
      return 1 / SLOW_MOTION.factor;
    }
    if (mode.kind === "running") return 1 / this.run.rateAt(this.time(now));
    return 1;
  }

  /** When a move by hand, or in slow motion to a stop, ends (ms), or `now`
   *  if none runs. */
  moveEnd(now: number): number {
    this.advance(now);
    const mode = this.mode;
    if (mode.kind === "rocking") return mode.start + ROCK_SECONDS * 1000;
    if (mode.kind === "slowing") return this.slowEnd(mode);
    return now;
  }

  /** When slow motion to a stop ends (ms). */
  private slowEnd(mode: Slowing): number {
    return mode.start + (mode.to - mode.from) * SLOW_MOTION.factor * 1000;
  }

  /** Slow motion: on to the next time that `stop` comes, at
   *  1/SLOW_MOTION.factor, then held there; or the run. If the stop is
   *  more than SLOW_MOTION.reach ahead, the time cuts to it. */
  slow(motion: SlowMotion, now: number): void {
    this.advance(now);
    const time = this.time(now);
    if (motion === "run") {
      if (this.mode.kind !== "running") {
        this.mode = { kind: "running", anchor: now, from: time };
      }
      return;
    }
    const at = stopTime(ESCAPEMENT, this.period, motion);
    const next = at + Math.ceil((time - at) / this.period) * this.period;
    this.mode =
      next - time > SLOW_MOTION.reach || next === time
        ? { kind: "paused", time: next }
        : { kind: "slowing", start: now, from: time, to: next };
  }

  /** Slow motion at once: at the stop, in the first period; the run from
   *  the stop `impulse`, in the middle of a tick. */
  placeSlow(motion: SlowMotion, now: number): void {
    const time = stopTime(
      ESCAPEMENT,
      this.period,
      motion === "run" ? "impulse" : motion,
    );
    this.mode =
      motion === "run"
        ? { kind: "running", anchor: now, from: time }
        : { kind: "paused", time };
  }

  resume(now: number): void {
    this.advance(now);
    const mode = this.mode;
    if (
      mode.kind === "held" ||
      mode.kind === "rocking" ||
      mode.kind === "slowing" ||
      mode.kind === "paused" ||
      mode.kind === "running"
    ) {
      // away, or in slow motion: the balance swings on from where the time
      // stands
      this.mode = { kind: "free", anchor: now, from: this.time(now) };
    } else if (mode.kind === "waiting") {
      this.mode = { kind: "free", anchor: mode.anchor, from: mode.from };
    } else if (mode.kind === "settling" || mode.kind === "rest") {
      this.mode = {
        kind: "resuming",
        start: now,
        extreme: mode.extreme,
        from: this.angle(now),
        speed: this.settlingSpeed(now),
        settleAfter: false,
      };
    } else if (mode.kind === "resuming") {
      mode.settleAfter = false;
    }
  }

  /** The mode's kind at `now`. */
  kindAt(now: number): Mode["kind"] {
    this.advance(now);
    return this.mode.kind;
  }

  /** While a resume runs at `now`: when it ends (ms), and the mechanism's
   *  time (s) then, at the opposite extreme. `null` otherwise. */
  resumeEnd(now: number): { at: number; time: number } | null {
    this.advance(now);
    if (this.mode.kind !== "resuming") return null;
    return {
      at: this.mode.start + this.settleSeconds * 1000,
      time: this.mode.extreme + this.period / 2,
    };
  }

  /** How long (ms) from `now` until the balance is at rest: 0 at rest, and
   *  `null` if it is not going to rest. */
  untilRest(now: number): number | null {
    this.advance(now);
    const milliseconds = this.settleSeconds * 1000;
    const mode = this.mode;
    const restAt = (start: number): number =>
      Math.max(0, start + milliseconds - now);
    switch (mode.kind) {
      case "free":
        return null;
      case "waiting":
        return restAt(mode.anchor + (mode.extreme - mode.from) * 1000);
      case "settling":
        return restAt(mode.start);
      case "rest":
        return 0;
      case "resuming":
        // on to the opposite extreme, then a settle from there
        return mode.settleAfter ? restAt(mode.start + milliseconds) : null;
      case "held":
      case "slowing":
      case "paused":
      case "running":
        return null;
      case "rocking":
        return mode.then === "rest"
          ? Math.max(0, mode.start + ROCK_SECONDS * 1000 - now)
          : null;
    }
  }

  /** Move a free swing's time on by `seconds`, at once: a time-lapse that
   *  has ended hands over its time ahead (`WatchModel`). */
  advanceBy(seconds: number): void {
    check(this.mode.kind === "free", "only a free swing moves on at once");
    this.mode = { ...this.mode, from: this.mode.from + seconds };
  }

  /** At once: for a slide reached directly, and for stills. */
  place(settled: boolean, now: number): void {
    this.mode = settled
      ? { kind: "rest", extreme: 0 }
      : { kind: "free", anchor: now, from: 0 };
  }

  /** Held by hand at once, after `rocks` rocks: at an extreme of the swing,
   *  between two tick windows, so the fork's bank alternates with `rocks`. */
  placeHeld(rocks: number): void {
    this.mode = { kind: "held", time: (rocks * this.period) / 2 };
  }
}

/** The mechanism's time and the balance's angle in a still, `seconds` after the
 *  slide was reached, or held by hand after `rocks` rocks (`null`: the
 *  balance drives it). Both come from one clock, as in the live watch, so a
 *  settled still shows the pose that the live watch settles into. */
export function stillPose(
  timing: Timing,
  settled: boolean,
  seconds: number,
  rocks: number | null = null,
  slow: SlowMotion | null = null,
): { time: number; swing: number } {
  const clock = new BalanceClock(timing, 0);
  if (slow === "run") clock.placeSlow("impulse", 0);
  else if (slow !== null) clock.placeSlow(slow, 0);
  else if (rocks === null) clock.place(settled, 0);
  else clock.placeHeld(rocks);
  return {
    time: clock.time(seconds * 1000),
    swing: clock.angle(seconds * 1000),
  };
}

// ---- the time-lapse's mechanism ---------------------------------------------
// The time-lapse (watch/mainspring.ts) moves the whole mechanism on, not only
// the train: its beats move the mechanism's time on, a beat a half period, so
// the balance, the fork and the train stay in step. At its full speed the
// balance swings 1,800 times a second: at 60 frames a second, that is a whole
// number of swings a frame, so a frame at each `now` would show it at its own
// slow pace, and the seconds hand, which turns once a frame, still. So each
// frame shows the mechanism at an instant in its shutter, the time
// since the last frame, spread evenly over successive frames: what moves
// faster than a frame can show blurs, and what moves slowly moves less than a
// frame's way out of line (docs/watch.md, "The Mainspring slide").

/** ms: the longest shutter. After a longer gap (a hidden tab, say), a frame
 *  does not look further back. */
export const SHUTTER_LIMIT_MS = 50;
/** The fraction of the golden ratio: successive frames' instants fill their
 *  shutters evenly. */
const GOLDEN_FRACTION = (Math.sqrt(5) - 1) / 2;

/** The instant (ms) that frame number `frame` shows: in the `shutter` ms
 *  before `now`. */
export function shutterInstant(
  now: number,
  shutter: number,
  frame: number,
): number {
  return now - ((frame * GOLDEN_FRACTION) % 1) * shutter;
}

/** The mechanism's time (s) and the balance's angle at `now`, `lapse` beats
 *  ahead of the balance's clock. An even number of beats is whole periods,
 *  and leaves the balance where its clock has it, settling or not. Between,
 *  during a time-lapse, the balance is on its free swing. */
export function mechanismAt(
  clock: BalanceClock,
  now: number,
  lapse: number,
): { time: number; swing: number } {
  const time = clock.time(now) + (lapse * clock.period) / 2;
  const swing = lapse % 2 === 0 ? clock.angle(now) : clock.swingAt(time);
  return { time, swing };
}

// ---- the train's clock: the free spin ---------------------------------------
// The train's position, in beats (`Motion.beats`). Normally it follows the
// mechanism, a whole number of teeth ahead: `lead` is an even number of beats
// (a tooth of the escape wheel is two beats), so the pallet stones meet the
// teeth as they did, and every wheel stays in mesh. During a free spin it
// turns on its own, at a speed in beats a second. It does not know what
// shows: the slide makes sure that nothing that would hold the escape wheel
// back is on the screen (docs/watch.md, "The free spin"):
//   - a spin starts when the old picture has faded out (the fade's
//     FADE_SECONDS), and speeds up in SPIN_UP_SECONDS;
//   - a stop keeps it spinning for FADE_SECONDS, while the pallet fades back
//     in, and then until the next tooth reaches the pallet: the lead reaches
//     the next even number of beats. From then on it follows the mechanism
//     again.
// It only goes forward. Times: `now` in ms; speeds in beats a second.

/** s: from still to the full speed of a spin. */
export const SPIN_UP_SECONDS = 0.6;

/** How far a spin has gone `seconds` after it started: its speed rises from 0
 *  to `speed` as a smoothstep in SPIN_UP_SECONDS, then holds. */
function spinDistance(speed: number, seconds: number): number {
  if (seconds <= 0) return 0;
  if (seconds >= SPIN_UP_SECONDS) {
    return speed * (seconds - SPIN_UP_SECONDS / 2);
  }
  const share = seconds / SPIN_UP_SECONDS;
  return (
    speed *
    SPIN_UP_SECONDS *
    (share * share * share - (share * share * share * share) / 2)
  );
}

interface Locked {
  kind: "locked";
  /** Even: whole teeth ahead of the mechanism. */
  lead: number;
}
interface Spinning {
  kind: "spinning";
  /** ms: when it starts to move. */
  start: number;
  speed: number;
  lead: number;
  /** The position where it started; set at the first frame after `start`. */
  from: number | null;
}
interface Stopping {
  kind: "stopping";
  spin: Spinning;
  /** ms: when the pallet is back, and can stop a tooth. */
  blocked: number;
  /** The lead at which it stops: the next tooth after `blocked`. */
  target: number | null;
}
type TrainMode = Locked | Spinning | Stopping;

export class TrainClock {
  mode: TrainMode = { kind: "locked", lead: 0 };

  /** Spin at `speed`, or follow the mechanism (`null`). `instantly`: a slide
   *  reached directly, already at speed or locked. */
  show(speed: number | null, now: number, instantly: boolean): void {
    const mode = this.mode;
    if (instantly) {
      this.mode =
        speed === null
          ? { kind: "locked", lead: 0 }
          : {
              kind: "spinning",
              start: now - SPIN_UP_SECONDS * 1000,
              speed,
              lead: 0,
              from: null,
            };
    } else if (speed !== null) {
      if (mode.kind === "locked") {
        this.mode = {
          kind: "spinning",
          start: now + FADE_SECONDS * 1000,
          speed,
          lead: mode.lead,
          from: null,
        };
      } else if (mode.kind === "stopping") {
        this.mode = mode.spin; // it had not stopped yet: it spins on
      }
    } else if (mode.kind === "spinning") {
      this.mode =
        now < mode.start
          ? { kind: "locked", lead: mode.lead } // it had not moved yet
          : {
              kind: "stopping",
              spin: mode,
              blocked: now + FADE_SECONDS * 1000,
              target: null,
            };
    }
  }

  /** The train's position at `now`, when the mechanism's position is
   *  `beats`. Call it with `now` that only goes forward. */
  position(now: number, beats: number): number {
    const mode = this.mode;
    switch (mode.kind) {
      case "locked":
        return beats + mode.lead;
      case "spinning":
        return this.spun(mode, now, beats);
      case "stopping": {
        const spun = this.spun(mode.spin, now, beats);
        if (now < mode.blocked) return spun;
        const lead = spun - beats;
        mode.target ??= 2 * Math.floor(lead / 2) + 2;
        if (lead < mode.target) return spun;
        this.mode = { kind: "locked", lead: mode.target };
        return beats + mode.target;
      }
    }
  }

  private spun(spin: Spinning, now: number, beats: number): number {
    if (now < spin.start) return beats + spin.lead;
    spin.from ??= beats + spin.lead;
    return spin.from + spinDistance(spin.speed, (now - spin.start) / 1000);
  }
}

// ---- the watch's model for the stage ----------------------------------------
/** What a slide asks of the watch's motion. */
export interface WatchModelState {
  /** The balance stops at rest. On the Mainspring slide, the story says
   *  when (`mainspring`). */
  settled: boolean;
  /** Degrees a second of the escape wheel: the train spins freely; `null`:
   *  it follows the mechanism. */
  spin: number | null;
  /** The Mainspring slide's stage (watch/mainspring.ts), or `null`. */
  mainspring: MainspringStage | null;
  /** The time-lapse's speed-up (watch/lapse.ts): 1, none. */
  lapse: number;
  /** Unwind with the barrel, without stopping at zero wind. Default false. */
  unwind?: boolean;
  /** Wind at this click before the camera moves. Default false. */
  wind?: boolean;
  /** The escape wheel's hand and its ghost point at 12 when the state
   *  shows, and the ghost turns at half the hand's speed. Default false:
   *  they turn with the escape wheel. */
  escapeHand?: boolean;
  /** The fork is held by hand, with the balance away, and has rocked this
   *  many times on the slide: a change rocks it once. Absent: the balance
   *  drives it. */
  rocks?: number;
  /** Slow motion of a tick: a stop, or the run. Absent: none. */
  slow?: SlowMotion;
}

/** The escape wheel's hand and its ghost, from when a state shows them.
 *  They point at 12 with the train at `up`: the next whole beat when the
 *  state shows, so that they rest there. `shown`: the state still shows
 *  them; after a step back, they turn on at their own pace while they fade
 *  out. */
interface EscapeHand {
  readonly up: number;
  readonly shown: boolean;
}

/** The train's beats in one turn of the barrel: one time-lapse. */
function barrelTurnBeats(watch: Watch): number {
  const { barrel } = watch.design.train;
  return Math.round(Math.abs(WOUND / barrel.step));
}

/** The article's twist of the balance (the `twist` slider): held at `angle`
 *  (degrees), or, from `letGo` (ms) on, swinging from it with no friction. */
export interface Twist {
  readonly angle: number;
  readonly letGo: number | null;
}

/** The balance's angle (degrees) at `now` (ms) in a twist. Let go, it starts
 *  at rest at its angle, an extreme, and swings with the balance's `period`
 *  (s). */
export function twistAngle(twist: Twist, now: number, period: number): number {
  if (twist.letGo === null) return twist.angle;
  const seconds = (now - twist.letGo) / 1000;
  return twist.angle * Math.cos((2 * Math.PI * seconds) / period);
}

export class WatchModel implements Model<WatchModelState> {
  private readonly watch: Watch;
  private readonly motion: Motion;
  private readonly clock: BalanceClock;
  private readonly train = new TrainClock();
  private readonly story: MainspringClock;
  /** The time-lapse: the whole mechanism runs ahead of the balance's clock
   *  (`clock`) by the time that the speed-up adds (watch/lapse.ts). */
  private readonly lapse: LapseClock;
  /** Whether the balance swings, as the story last had it; `null` off the
   *  story. */
  private runs: boolean | null = null;
  /** A settle that waits for the time-lapse's hand-over: it was asked for
   *  while the balance resumed with time ahead (`settle`). */
  private settleAfterLapse = false;
  /** The article's twist, in place of the balance's clock; `null` off it. */
  private twisted: Twist | null = null;
  /** The barrel's angle when the running spring was wound, or null off
   *  that state. */
  private woundAt: number | null = null;
  /** The escape wheel's hand and its ghost, once a state shows them;
   *  `null`: they turn with the escape wheel. */
  private escapeHand: EscapeHand | null = null;
  /** The rocks of the fork by hand, as the last state had them; `null`: the
   *  balance drives the fork. */
  private rocks: number | null = null;
  /** ms: the last frame's `now`, for the next frame's shutter. */
  private lastFrame: number | null = null;
  /** The frames drawn, to spread their instants over their shutters. */
  private frames = 0;

  constructor(watch: Watch, now = performance.now()) {
    this.watch = watch;
    this.motion = motionOf(watch);
    this.clock = new BalanceClock(watch.design.timing, now);
    this.story = new MainspringClock(barrelTurnBeats(watch));
    this.lapse = new LapseClock(now);
  }

  /** The beats that the time-lapse has moved the mechanism on, at `now`: a
   *  beat for each half period of its time ahead (watch/lapse.ts). */
  private lapseBeats(now: number): number {
    const { period } = this.watch.design.timing;
    return (2 * this.lapse.ahead(now)) / period;
  }

  /** Once the time-lapse has ended, move its time ahead into the balance's
   *  clock: the mechanism's time does not change, and the balance can rest
   *  again (`BalanceClock.advanceBy`). Only a free swing can take it, and a
   *  time-lapse runs only on one (`watchLapse`). Then a settle that waited
   *  for it starts. */
  private endLapse(now: number): void {
    if (this.clock.kindAt(now) !== "free") return;
    const ahead = this.lapse.takeAhead(now);
    if (ahead !== 0) this.clock.advanceBy(ahead);
    if (this.settleAfterLapse && this.lapse.ahead(now) === 0) {
      this.settleAfterLapse = false;
      this.clock.settle(now);
    }
  }

  /** Bring the balance to rest. A resume ends at an extreme of the balance's
   *  clock, which with time ahead is not one of the mechanism: so a settle
   *  that comes while it resumes with time ahead lets it end in a free
   *  swing, which takes the time ahead (`endLapse`), and settles from
   *  there. Not an oversight: a settle at once would rest the balance and
   *  the train off their rest pose, and a time ahead rounded to whole
   *  periods would jump the mechanism. */
  private settle(now: number): void {
    if (this.clock.kindAt(now) === "resuming" && this.lapse.ahead(now) !== 0) {
      this.clock.resume(now);
      this.settleAfterLapse = true;
    } else this.clock.settle(now);
  }

  private resume(now: number): void {
    this.settleAfterLapse = false;
    this.clock.resume(now);
  }

  show(
    state: WatchModelState,
    now: number,
    instantly: boolean,
    after = now,
  ): void {
    this.story.show(state.mainspring, now, instantly, after);
    // a change of speed-up eases while the camera moves; a balance that
    // goes to rest needs the time-lapse ended first
    if (instantly) this.lapse.jump(state.lapse, now);
    else {
      this.lapse.show(state.lapse, now, state.settled ? 0 : TOGETHER_SECONDS);
    }
    this.endLapse(now);
    const rocks = state.rocks ?? null;
    const slow = state.slow ?? null;
    if (instantly) {
      if (slow !== null) this.clock.placeSlow(slow, now);
      else if (rocks === null) this.clock.place(state.settled, now);
      else this.clock.placeHeld(rocks);
      this.settleAfterLapse = false;
      this.runs = state.mainspring === null ? null : !state.settled;
    } else if (state.mainspring === null) {
      if (slow !== null) this.clock.slow(slow, now);
      else if (rocks !== null) {
        if (this.rocks === null) this.clock.hold(now);
        else if (rocks !== this.rocks) this.clock.rock(now);
      } else if (state.settled) this.settle(now);
      else this.resume(now);
      this.runs = null;
    }
    this.rocks = rocks;
    // on the story, the frame starts and stops the balance when the story
    // says (`MainspringClock.runs`)
    this.train.show(
      state.spin === null ? null : spinBeats(this.watch, state.spin),
      now,
      instantly,
    );
    if (!state.unwind) this.woundAt = null;
    else if (instantly || state.wind || this.woundAt === null) {
      this.woundAt = this.barrelAngle(this.mechanismAt(now).beats);
    }
    const escapeHand = this.escapeHand;
    if (state.escapeHand === true) {
      if (instantly || !escapeHand?.shown) {
        // a whole beat: the train rests on one, and steps between two
        const up = Math.ceil(this.mechanismAt(now).beats);
        this.escapeHand = { up, shown: true };
      }
    } else if (instantly) this.escapeHand = null;
    else if (escapeHand !== null) {
      this.escapeHand = { ...escapeHand, shown: false };
    }
  }

  /** The escape wheel's hand and its ghost with the train at `beats`
   *  (`escapeHandBeats`). */
  private escapeHandAt(beats: number): EscapeHandBeats {
    const escapeHand = this.escapeHand;
    return escapeHand === null
      ? { hand: beats, ghost: beats }
      : escapeHandBeats(beats, escapeHand.up);
  }

  /** The mechanism and train at `now`, with the lapse in beats. */
  private mechanismAt(
    now: number,
    lapse = this.story.trainBeats(now) + this.lapseBeats(now),
  ): {
    time: number;
    swing: number;
    beats: number;
  } {
    const { time, swing } = mechanismAt(this.clock, now, lapse);
    const beats = this.train.position(now, this.motion.beats(time));
    return { time, swing, beats };
  }

  /** Degrees: the barrel at the train's position. */
  private barrelAngle(beats: number): number {
    return this.motion.barrelAngle(beats);
  }

  frame(now: number, renderer: Renderer): Map<Group, Float32Array> {
    // the time-lapse's beats at this frame's instant in its shutter: before
    // anything at `now`, so that the story has not yet moved on past it
    const shutter = clamp(now - (this.lastFrame ?? now), 0, SHUTTER_LIMIT_MS);
    this.lastFrame = now;
    this.frames += 1;
    this.endLapse(now);
    // in slow motion nothing moves too fast to show, and the time ahead,
    // negative, sampled before `now` but added to the clock at `now`, would
    // put the mechanism up to (1 - speed-up) of a frame back and forth
    const instant =
      this.lapse.speedUp(now) < 1
        ? now
        : shutterInstant(now, shutter, this.frames);
    const lapse = this.story.trainBeats(instant) + this.lapseBeats(instant);
    const runs = this.story.runs(now);
    if (runs !== null && runs !== this.runs) {
      if (runs) this.resume(now);
      else this.settle(now);
      this.runs = runs;
    }
    const mechanism = this.mechanismAt(now, lapse);
    const { time, beats } = mechanism;
    const swing = this.twisted
      ? twistAngle(this.twisted, now, this.watch.design.timing.period)
      : mechanism.swing;
    renderer.updateMesh(this.watch.spring, this.motion.springGeometry(swing));
    const pose =
      this.woundAt === null
        ? this.story.pose(now)
        : runningSpringPose(this.woundAt, this.barrelAngle(beats));
    // given at every frame: views that share a renderer share the mesh
    // (webgl/shared.ts), and another view's model may have drawn its own
    // pose since
    renderer.updateMesh(
      this.watch.mainspring,
      this.motion.mainspringGeometry(pose),
    );
    return this.motion.matrices(
      time,
      swing,
      beats,
      pose.arbor,
      this.escapeHandAt(beats),
    );
  }

  /** Hold the balance at `angle` (degrees), in place of its clock, or with
   *  `letGo` let it swing from there: the article's `twist` slider. */
  twist(angle: number, now: number, letGo: boolean): void {
    this.twisted = { angle, letGo: letGo ? now : null };
  }

  /** Hold the Mainspring slide's story at `time` on its line (s): the
   *  article's slider (`MainspringClock.hold`). Show a state with the story
   *  first. */
  scrub(time: number, now: number): void {
    this.story.hold(time, now);
  }

  /** The winding key, while the story shows it. */
  extra(now: number): Extra | null {
    const { key } = this.story.pose(now);
    return key > 0 ? { meshes: this.watch.key, opacity: key } : null;
  }

  /** Rock the fork that a hand holds, as a press of the article's button
   *  does: in ROCK_SECONDS, or `atOnce`. Nothing if the balance drives it. */
  rock(now: number, atOnce: boolean): void {
    if (this.rocks !== null) this.clock.rock(now, atOnce);
  }

  /** When the story's last move, a move by hand, or slow motion to a stop,
   *  ends (ms), or `now`. */
  endAt(now: number): number {
    return Math.max(this.story.endAt(now), this.clock.moveEnd(now));
  }

  moving(now: number): boolean {
    return this.story.moving(now) || this.clock.moveEnd(now) > now;
  }

  /** s of the mechanism for a second of the screen, at `now`: the
   *  time-lapse's speed-up (while it changes, between the two;
   *  watch/lapse.ts), times the slow motion's (`BalanceClock.speed`). */
  speedUp(now: number): number {
    return this.lapse.speedUp(now) * this.clock.speed(now);
  }

  /** How long (ms) from `now` until the balance is at rest: 0 at rest, and
   *  `null` if it is not going to rest. */
  untilRest(now: number): number | null {
    if (!this.settleAfterLapse) return this.clock.untilRest(now);
    // the resume ends in a free swing, which takes the time ahead, waits
    // for its next extreme, and settles
    const end = this.clock.resumeEnd(now) ?? {
      at: now,
      time: this.clock.time(now),
    };
    const time = end.time + this.lapse.ahead(end.at);
    return (
      Math.max(0, end.at - now) +
      (this.clock.nextExtreme(time) - time) * 1000 +
      this.clock.settleSeconds * 1000
    );
  }

  /** s: the mechanism's time at `now` (ms), as a frame shows it: what
   *  follows the mechanism, as the pushes' arrows do, asks for it at each
   *  frame. */
  mechanismTime(now: number): number {
    return this.mechanismAt(now).time;
  }

  /** The teeth's strikes on the pallet stones from `from` to `now` (ms), and
   *  the mechanism's time at `now`, to pass as `from` next time. The strikes
   *  are in order, each with the moment it happened (ms), found from the
   *  mechanism's time at `from` and at `now`. None if `from` is `undefined`, or
   *  if the mechanism's time went back (a jump to a slide). Call it with `now`
   *  that only goes forward. */
  strikes(
    from: { now: number; time: number } | undefined,
    now: number,
  ): { strikes: { at: number; window: number }[]; time: number } {
    const time = this.clock.time(now);
    if (!from || !(time > from.time)) return { strikes: [], time };
    const strikes = strikesBetween(
      this.watch.design.timing,
      from.time,
      time,
    ).map(({ time: strikeTime, window }) => ({
      at:
        from.now +
        ((strikeTime - from.time) / (time - from.time)) * (now - from.now),
      window,
    }));
    return { strikes, time };
  }

  phase(now: number): string {
    this.clock.time(now); // moves the mode on
    const story = this.story.phase(now);
    if (story !== null) return story;
    if (this.train.mode.kind !== "locked") {
      return `train ${this.train.mode.kind}`;
    }
    return this.clock.mode.kind === "free"
      ? "idle"
      : `balance ${this.clock.mode.kind}`;
  }
}

/** A spin of the escape wheel, `degrees` a second, in beats a second. It must
 *  be faster than the mechanism's, or the next tooth would never catch up
 *  with the pallet: the mechanism makes a beat each half period. */
export function spinBeats(watch: Watch, degrees: number): number {
  const { escape } = watch.design.train;
  const beats = degrees / Math.abs(escape.step);
  const mechanism = 2 / watch.design.timing.period;
  check(
    beats > mechanism,
    `a spin of ${String(degrees)} deg/s is not faster than the mechanism's ${String(mechanism * Math.abs(escape.step))}`,
  );
  return beats;
}
