// The escapement's motion, solved from its shapes: where the pallet fork and
// the escape wheel are at each moment of a tick, so that every frame is a
// moment that a real escapement could have, at any speed (docs/watch.md,
// "The escapement's contacts"). It writes watch/escapement.json, which the
// model reads:
//
//     node art/escapement-motion.ts            # in watches/: write it
//     node art/escapement-motion.ts --check    # fail if it differs
//
// It runs here, not in the browser, so a reader's phone only reads tables.
// `--check` compares what the file means, not its bytes: `pnpm format`
// rewrites its spacing.
//
// The rules, in each tick window (`solveTick`):
//   - The balance swings as a cosine (`balanceAngle`); the jewel turns with it.
//   - The jewel pushes the fork from behind, on the notch's wall: unlocking.
//   - Once the tooth slides onto the stone's impulse face, the tooth pushes
//     the stone. The fork runs ahead of the jewel, at `crossSpeed`, until the
//     notch's other wall meets the jewel (the kick); then the fork pushes
//     the jewel: the impulse. It goes on with the jewel to its bank.
//   - The mainspring turns the wheel forward as far as the fork lets it, at
//     most at `dropSpeed`: with the stone during the impulse, free in the
//     drop, until a tooth lands on the other stone.
//   - Where the fork pushes into the wheel, the wheel turns back until it
//     only touches it: the stones' locking faces have draw, so a stone that
//     the jewel pulls out of its lock pushes the tooth back (the recoil).
//     As the fork runs on to its bank after a lock, the draw lets the wheel
//     creep forward to its whole beat.

import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { isDeepStrictEqual, parseArgs } from "node:util";
import type { Point2 } from "../webgl/mesh.ts";
import { near } from "../webgl/flight.ts";
import { degrees } from "../webgl/math.ts";
import {
  contains,
  distanceToSegment,
  edgesOf,
  placed,
} from "../webgl/polygon.ts";
import {
  DESIGN,
  balanceAngle,
  landingStone,
  startBank,
  windowMiddle,
} from "../watch/design.ts";
import type { Design } from "../watch/design.ts";
import {
  escapeWheelPath,
  forkShapes,
  jewelPath,
} from "../watch/escapement-shapes.ts";
import type { ForkShapes } from "../watch/escapement-shapes.ts";
import type { Path } from "../watch/path.ts";
import { polar } from "../watch/shapes.ts";

const FILE = fileURLToPath(
  new URL("../watch/escapement.json", import.meta.url),
);

/** The numbers of the motion that the shapes do not set. */
interface MotionSettings {
  /** s of mechanism time between two solved moments. */
  readonly step: number;
  /** Degrees a second: how fast the escape wheel turns when nothing holds
   *  it (the drop). */
  readonly dropSpeed: number;
  /** Degrees a second: how fast the fork runs ahead of the jewel, across
   *  the notch, once the tooth pushes it. */
  readonly crossSpeed: number;
  /** Degrees of the wheel: the impulse has begun once the wheel has turned
   *  this far forward from the end of its recoil. */
  readonly impulseStart: number;
  /** Degrees of the wheel: how far back the recoil may turn it. */
  readonly recoilReach: number;
  /** px: the landing stone touches a tooth, the strike, within this. */
  readonly touch: number;
  /** Degrees: the tables keep a moment only where the motion leaves a
   *  straight line by more than this (`simplify`). */
  readonly tolerance: number;
  /** Degrees: a bisection stops when its interval is this narrow. */
  readonly precision: number;
}

const MOTION_SETTINGS: MotionSettings = Object.freeze({
  step: 0.00005,
  dropSpeed: 600,
  crossSpeed: 400,
  impulseStart: 0.05,
  recoilReach: 3,
  touch: 0.01,
  tolerance: 0.01,
  precision: 1e-4,
});

// ---- geometry -----------------------------------------------------------------
type Polygon = readonly Point2[];

/** The first contour of `path`, as a closed polygon. */
function polygonOf(path: Path): Point2[] {
  const [contour] = path.contours();
  if (contour === undefined) throw new Error("a shape with no outline");
  return contour.points;
}

/** `points`, given in the world, in the frame of a part at `origin` turned
 *  `turn` degrees: the inverse of `placed`. */
function into(points: Polygon, turn: number, origin: Point2): Point2[] {
  return placed(
    points.map(([x, y]): Point2 => [x - origin[0], y - origin[1]]),
    -turn,
  );
}

/** Twice the signed area of the triangle `start`, `end`, `point`: which
 *  side of the line from `start` to `end` the point is on. */
function orientation(start: Point2, end: Point2, point: Point2): number {
  return (
    (end[0] - start[0]) * (point[1] - start[1]) -
    (end[1] - start[1]) * (point[0] - start[0])
  );
}

/** px: two outlines that cut into each other by less than this touch. An
 *  arc is drawn as chords, so a point on the arc can be this far past one. */
const CONTACT_TOLERANCE = 0.002;
/** px: a part cuts into another, an error, if it cuts in by more than
 *  this. A part that moves up to a touch stops within CONTACT_TOLERANCE of
 *  it, and the next moment's chords can be a little farther in. */
const CUT_TOLERANCE = 3 * CONTACT_TOLERANCE;

/** Do the segments cross, each with both its ends more than `far` (px)
 *  from the other's line? */
function crosses(
  [start, end]: readonly [Point2, Point2],
  [otherStart, otherEnd]: readonly [Point2, Point2],
  far: number,
): boolean {
  const length = Math.hypot(end[0] - start[0], end[1] - start[1]);
  const otherLength = Math.hypot(
    otherEnd[0] - otherStart[0],
    otherEnd[1] - otherStart[1],
  );
  if (length === 0 || otherLength === 0) return false;
  // each end's signed distance from the other segment's line
  const apart = (first: number, second: number): boolean =>
    (first > far && second < -far) || (first < -far && second > far);
  return (
    apart(
      orientation(start, end, otherStart) / length,
      orientation(start, end, otherEnd) / length,
    ) &&
    apart(
      orientation(otherStart, otherEnd, start) / otherLength,
      orientation(otherStart, otherEnd, end) / otherLength,
    )
  );
}

/** The mean of a polygon's corners: inside it, if it is convex. */
function middleOf(polygon: Polygon): Point2 {
  const sum = polygon.reduce<Point2>(
    (total, [x, y]) => [total[0] + x, total[1] + y],
    [0, 0],
  );
  return [sum[0] / polygon.length, sum[1] / polygon.length];
}

/** A closed polygon whose edges are found by where they are: a fixed shape
 *  that moving shapes are tested against, in its own frame. */
class EdgeGrid {
  private readonly cells = new Map<number, [Point2, Point2][]>();
  private readonly size: number;
  private readonly polygon: Polygon;
  /** The polygon's box: [left, top, right, bottom]. */
  private readonly box: [number, number, number, number];

  constructor(polygon: Polygon, size: number) {
    this.size = size;
    this.polygon = polygon;
    const xs = polygon.map(([x]) => x);
    const ys = polygon.map(([, y]) => y);
    this.box = [
      Math.min(...xs),
      Math.min(...ys),
      Math.max(...xs),
      Math.max(...ys),
    ];
    for (const edge of edgesOf(polygon)) {
      this.forEachCell(edge[0], edge[1], 0, (key) => {
        const list = this.cells.get(key);
        if (list) list.push(edge);
        else this.cells.set(key, [edge]);
      });
    }
  }

  /** Each cell that the box round two points, grown by `margin`, covers. */
  private forEachCell(
    start: Point2,
    end: Point2,
    margin: number,
    use: (key: number) => void,
  ): void {
    const { size } = this;
    const x0 = Math.floor((Math.min(start[0], end[0]) - margin) / size);
    const x1 = Math.floor((Math.max(start[0], end[0]) + margin) / size);
    const y0 = Math.floor((Math.min(start[1], end[1]) - margin) / size);
    const y1 = Math.floor((Math.max(start[1], end[1]) + margin) / size);
    for (let x = x0; x <= x1; x++) {
      for (let y = y0; y <= y1; y++) use((x + 512) * 1024 + (y + 512));
    }
  }

  /** Is the box round two points, grown by `margin`, clear of the
   *  polygon's box? Then no edge of the polygon is within `margin` of the
   *  segment between them. */
  private clear(start: Point2, end: Point2, margin: number): boolean {
    const [left, top, right, bottom] = this.box;
    return (
      Math.max(start[0], end[0]) + margin < left ||
      Math.min(start[0], end[0]) - margin > right ||
      Math.max(start[1], end[1]) + margin < top ||
      Math.min(start[1], end[1]) - margin > bottom
    );
  }

  /** Each edge near the segment from `start` to `end`, perhaps more than
   *  once; stops when `use` returns true, and returns whether it did. */
  private someNear(
    [start, end]: readonly [Point2, Point2],
    margin: number,
    use: (edge: readonly [Point2, Point2]) => boolean,
  ): boolean {
    if (this.clear(start, end, margin)) return false;
    let found = false;
    this.forEachCell(start, end, margin, (key) => {
      if (found) return;
      for (const edge of this.cells.get(key) ?? []) {
        if (use(edge)) {
          found = true;
          return;
        }
      }
    });
    return found;
  }

  /** Does `polygon` cut into this one by more than `tolerance` (px): does
   *  an edge of it cross an edge of this one, or, for a small convex part,
   *  does it lie wholly inside this one (`middle`, a point well inside it,
   *  is inside this one)? */
  crossedBy(
    polygon: Polygon,
    tolerance: number,
    middle: Point2 | null,
  ): boolean {
    if (middle !== null && contains(this.polygon, middle)) return true;
    return edgesOf(polygon).some((edge) =>
      this.someNear(edge, 0, (own) => crosses(edge, own, tolerance)),
    );
  }

  /** The least distance from an edge of `polygon` to one of this one's,
   *  up to `reach` (px): Infinity if none is nearer. */
  distanceTo(polygon: Polygon, reach: number): number {
    let least = Infinity;
    for (const edge of edgesOf(polygon)) {
      const [start, end] = edge;
      this.someNear(edge, reach, ([ownStart, ownEnd]) => {
        least = Math.min(
          least,
          distanceToSegment(start, ownStart, ownEnd),
          distanceToSegment(end, ownStart, ownEnd),
          distanceToSegment(ownStart, start, end),
          distanceToSegment(ownEnd, start, end),
        );
        return false;
      });
    }
    return least;
  }
}

export class EscapementShapes {
  readonly design: Design;
  /** The wheel's outline, about its arbor, at rest. */
  private readonly wheel: EdgeGrid;
  /** The fork's outline and its stones, about its pivot, at angle 0. */
  private readonly forkShapes: ForkShapes;
  /** The fork's outline, in its own frame, for the jewel. */
  private readonly fork: EdgeGrid;
  /** The jewel, about the balance's arbor, at rest. */
  private readonly jewel: Point2[];

  constructor(design: Design) {
    this.design = design;
    this.wheel = new EdgeGrid(polygonOf(escapeWheelPath(design)), 2);
    this.forkShapes = forkShapes(design);
    this.fork = new EdgeGrid(this.forkShapes.outline, 2);
    this.jewel = polygonOf(jewelPath(design));
  }

  /** The fork's outline and stones in the wheel's frame. */
  private forkInWheel(
    fork: number,
    wheel: number,
  ): Pick<ForkShapes, "outline" | "stones"> {
    const { pivot } = this.design.fork;
    const arbor = this.design.train.escape.arbor;
    const inWheel = (shape: Point2[]): Point2[] =>
      into(placed(shape, fork, pivot), wheel, arbor);
    const { outline, stones } = this.forkShapes;
    return {
      outline: inWheel(outline),
      stones: [inWheel(stones[0]), inWheel(stones[1])],
    };
  }

  /** The jewel, with the balance at `swing`, in the fork's frame at `fork`. */
  private jewelInFork(swing: number, fork: number): Point2[] {
    const { balance } = this.design;
    return into(
      placed(this.jewel, swing, balance.arbor),
      fork,
      this.design.fork.pivot,
    );
  }

  /** Does the fork, at `fork` degrees, cut into the wheel, turned `wheel`
   *  degrees from rest? */
  wheelHitsFork(
    wheel: number,
    fork: number,
    tolerance = CONTACT_TOLERANCE,
  ): boolean {
    const { outline, stones } = this.forkInWheel(fork, wheel);
    return (
      this.wheel.crossedBy(outline, tolerance, null) ||
      stones.some((stone) =>
        this.wheel.crossedBy(stone, tolerance, middleOf(stone)),
      )
    );
  }

  /** px: how far the wheel is from each stone, exit and entry, up to
   *  `reach`. */
  stoneGaps(wheel: number, fork: number, reach: number): [number, number] {
    const [exit, entry] = this.forkInWheel(fork, wheel).stones;
    return [
      this.wheel.distanceTo(exit, reach),
      this.wheel.distanceTo(entry, reach),
    ];
  }

  /** Does the jewel, with the balance at `swing`, cut into the fork at
   *  `fork`? */
  jewelHitsFork(
    swing: number,
    fork: number,
    tolerance = CONTACT_TOLERANCE,
  ): boolean {
    const jewel = this.jewelInFork(swing, fork);
    return this.fork.crossedBy(jewel, tolerance, middleOf(jewel));
  }

  /** px: how far the jewel is from the fork, up to `reach`. */
  jewelGap(swing: number, fork: number, reach: number): number {
    return this.fork.distanceTo(this.jewelInFork(swing, fork), reach);
  }

  /** The fork angles, in degrees, that the jewel allows with the balance at
   *  `swing`: the fork can turn from the first to the second without
   *  touching it. Infinite where the jewel stops nothing. */
  jewelBounds(swing: number, precision: number): [number, number] {
    const { balance, fork } = this.design;
    const centre = polar(
      balance.impulsePinRadius,
      balance.pinDirection + swing,
      balance.arbor,
    );
    // the fork angle that points the notch at the jewel's centre
    const facing =
      degrees(
        Math.atan2(centre[1] - fork.pivot[1], centre[0] - fork.pivot[0]),
      ) - fork.heading;
    const middle = near(facing, 0);
    if (this.jewelHitsFork(swing, middle)) {
      throw new Error(
        `the jewel does not fit the notch at swing ${swing.toFixed(2)}`,
      );
    }
    const bound = (side: number): number => {
      const far = middle + side * JEWEL_REACH;
      if (!this.jewelHitsFork(swing, far)) return side * Infinity;
      return bisect(
        middle,
        far,
        (angle) => this.jewelHitsFork(swing, angle),
        precision,
      );
    };
    return [bound(-1), bound(1)];
  }
}

/** Degrees of the wheel: the step back by which the recoil looks for a
 *  place where the fork lets the wheel be. */
const RECOIL_STEP = 0.01;

/** Degrees: how far either way from the notch's middle `jewelBounds`
 *  looks for the jewel. */
const JEWEL_REACH = 15;

/** The last value from `free` toward `blocked` at which `hits` is false:
 *  `hits(free)` is false and `hits(blocked)` true. */
function bisect(
  free: number,
  blocked: number,
  hits: (value: number) => boolean,
  precision: number,
): number {
  let [low, high] = [free, blocked];
  while (Math.abs(high - low) > precision) {
    const middle = (low + high) / 2;
    if (hits(middle)) high = middle;
    else low = middle;
  }
  return low;
}

// ---- the solve -------------------------------------------------------------------
/** One solved moment of a tick. */
interface Moment {
  /** s of mechanism time from the period's start. */
  readonly time: number;
  /** Degrees. */
  readonly fork: number;
  /** Degrees from the wheel's rest: the train's turn. */
  readonly wheel: number;
}

/** A tick, solved: what the model needs (`Tick` in watch/escapement.ts),
 *  in fractions of the period. Both tables run from the tick's start to its
 *  end. */
interface SolvedTick {
  /** The tooth leaves the locking face, and begins to push: the let-off. */
  readonly impulse: number;
  /** The fork, run ahead of the jewel across the notch's play, meets it:
   *  the kick. From here the fork pushes the jewel. */
  readonly kick: number;
  /** The tooth leaves the stone, and the wheel turns free. */
  readonly drop: number;
  readonly strike: number;
  /** (fraction, the fork's turn from its start bank, 0, to its end bank,
   *  1). */
  readonly fork: Point2[];
  /** (fraction, beats from the window's start, 0 to 1). */
  readonly beats: Point2[];
}

/** Tick window `window` (0: the fork turns from -bank to +bank; 1: back). */
function solveTick(
  shapes: EscapementShapes,
  window: 0 | 1,
  settings: MotionSettings = MOTION_SETTINGS,
): SolvedTick {
  const { design } = shapes;
  const { timing } = design;
  const { step: wheelStep } = design.train.escape;
  const fromBank = startBank(window, timing.bank);
  const toBank = -fromBank;
  const way = Math.sign(toBank); // the way the fork turns
  const turn = Math.sign(wheelStep); // the way the wheel turns
  const locked = window * wheelStep;
  const landed = locked + wheelStep;
  const middle = windowMiddle(window) * timing.period;
  const dt = settings.step;
  let fork = fromBank;
  // the wheel's tries at the fork's angle: while a tooth is locked the fork
  // stands, and the same tries come back at each step
  let triedAt = NaN;
  let tries = new Map<number, boolean>();
  const wheelHits = (angle: number): boolean => {
    if (fork !== triedAt) {
      triedAt = fork;
      tries = new Map();
    }
    let hit = tries.get(angle);
    if (hit === undefined) {
      hit = shapes.wheelHitsFork(angle, fork);
      tries.set(angle, hit);
    }
    return hit;
  };
  let wheel = locked;
  let impulse = false;
  // until the impulse: the recoil's lowest angle, and when the wheel was
  // last there (the let-off)
  let lowest = locked;
  let lowestTime = NaN;
  let impulseTime = NaN;
  let kickTime = NaN;
  let strikeTime = NaN;
  const landing = landingStone(window);
  const moments: Moment[] = [];
  for (
    let time = middle - timing.period / 8;
    time < middle + timing.period / 8;
    time += dt
  ) {
    const swing = balanceAngle(timing, time);
    const [low, high] = shapes.jewelBounds(swing, settings.precision);
    const behind = way > 0 ? low : high;
    const ahead = way > 0 ? high : low;
    // the fork, as its progress toward the end bank: pushed by the jewel;
    // in the impulse, ahead of it
    const progress = way * fork;
    let next = Math.max(progress, way * behind);
    if (impulse) {
      const run = progress + settings.crossSpeed * dt;
      // the notch's other wall meets the jewel: the kick
      if (Number.isNaN(kickTime) && run >= way * ahead) kickTime = time;
      next = Math.max(next, Math.min(way * ahead, run));
    }
    if (way * behind > timing.bank + 1e-6) {
      throw new Error(
        `the jewel pushes the fork past its bank at ${time.toFixed(5)} s`,
      );
    }
    fork = way * Math.min(next, timing.bank);
    if (wheelHits(wheel)) {
      // the stone pushes the tooth back: the recoil, only while the fork
      // unlocks the wheel
      if (impulse) {
        throw new Error(
          `the fork cuts into the wheel at ${time.toFixed(5)} s: fork ${fork.toFixed(3)}, wheel ${wheel.toFixed(3)}`,
        );
      }
      let free = wheel;
      do {
        free -= turn * RECOIL_STEP;
        if (turn * (locked - free) > settings.recoilReach) {
          throw new Error(
            `the fork pushes the wheel back more than ${String(settings.recoilReach)} degrees at ${time.toFixed(5)} s`,
          );
        }
      } while (wheelHits(free));
      wheel = bisect(free, wheel, wheelHits, settings.precision);
    } else {
      // the wheel: as far forward as the fork lets it
      let tried = wheel + turn * settings.dropSpeed * dt;
      if (turn * tried > turn * landed) tried = landed;
      if (tried !== wheel) {
        wheel = wheelHits(tried)
          ? bisect(wheel, tried, wheelHits, settings.precision)
          : tried;
      }
    }
    // Until the let-off, the stone holds the wheel at its lock or behind it:
    // what the wheel moves forward inside the contact's tolerance is not
    // shown.
    if (!impulse && turn * wheel > turn * locked) wheel = locked;
    if (shapes.wheelHitsFork(wheel, fork, CUT_TOLERANCE)) {
      throw new Error(
        `the fork cuts into the wheel at ${time.toFixed(5)} s: fork ${fork.toFixed(3)}, wheel ${wheel.toFixed(3)}`,
      );
    }
    if (!impulse) {
      if (turn * wheel <= turn * lowest) {
        lowest = wheel;
        lowestTime = time;
      }
      if (turn * (wheel - lowest) > settings.impulseStart) {
        impulse = true;
        impulseTime = lowestTime;
      }
    } else if (
      Number.isNaN(strikeTime) &&
      shapes.stoneGaps(wheel, fork, 2 * settings.touch)[landing] <=
        settings.touch
    ) {
      strikeTime = time;
    }
    moments.push({ time, fork, wheel });
  }
  const moved = moments.filter(
    (moment) => moment.fork !== fromBank || moment.wheel !== locked,
  );
  const first = moved[0];
  const last = moments.find(
    (moment) => moment.fork === toBank && moment.wheel === landed,
  );
  const strikeAt = moments.findIndex((moment) => moment.time === strikeTime);
  const strike = moments[strikeAt];
  const letOff = moments.find((moment) => moment.time === impulseTime);
  const kick = moments.find((moment) => moment.time === kickTime);
  if (
    first === undefined ||
    last === undefined ||
    strike === undefined ||
    letOff === undefined
  ) {
    const final = moments.at(-1);
    throw new Error(
      `tick window ${String(window)} does not end at its bank: at the end, fork ${String(final?.fork)}, wheel ${String(final?.wheel)}`,
    );
  }
  if (kick === undefined) {
    throw new Error(
      `tick window ${String(window)}: the fork never meets the jewel after the let-off`,
    );
  }
  // the drop: the first moment, before the strike, at which no tooth
  // touches the stone that let it off
  const letGo = 1 - landing;
  let dropAt = strikeAt;
  while (dropAt > 0) {
    const before = moments[dropAt - 1];
    if (before === undefined) break;
    const gap =
      shapes.stoneGaps(before.wheel, before.fork, 2 * settings.touch)[letGo] ??
      Infinity;
    if (gap <= settings.touch) break;
    dropAt--;
  }
  const drop = moments[dropAt];
  if (drop === undefined || drop === strike) {
    throw new Error(`tick window ${String(window)} has no drop`);
  }
  const startTime = first.time - dt;
  const span = moments.filter(
    (moment) => moment.time >= startTime && moment.time <= last.time,
  );
  const { period } = timing;
  // the tables start a step before the first move
  const kept: Moment[] = [
    { time: startTime, fork: fromBank, wheel: locked },
    ...span,
  ];
  // each table keeps the phases' moments, and the fork's arrival at its
  // bank, whatever `simplify` would drop
  const pinned = [
    kept.indexOf(letOff),
    kept.indexOf(kick),
    kept.indexOf(drop),
    kept.indexOf(strike),
    kept.findIndex((moment) => moment.fork === toBank),
  ];
  const table = (value: (moment: Moment) => number): Point2[] =>
    kept.map((moment) => [moment.time / period, value(moment)]);
  const forkTurn = toBank - fromBank;
  return {
    impulse: letOff.time / period,
    kick: kick.time / period,
    drop: drop.time / period,
    strike: strike.time / period,
    fork: simplify(
      table((moment) => (moment.fork - fromBank) / forkTurn),
      settings.tolerance / Math.abs(forkTurn),
      pinned,
    ),
    beats: simplify(
      table((moment) => (moment.wheel - locked) / wheelStep),
      settings.tolerance / Math.abs(wheelStep),
      pinned,
    ),
  };
}

/** The points of a polyline that it needs: where it leaves the straight line
 *  between its kept neighbours by more than `tolerance` in value
 *  (Ramer-Douglas-Peucker, on the second coordinate). It keeps the ends, and
 *  the points at the indices `pinned`. */
function simplify(
  points: readonly Point2[],
  tolerance: number,
  pinned: readonly number[] = [],
): Point2[] {
  const keep = points.map(
    (_, index) =>
      index === 0 || index === points.length - 1 || pinned.includes(index),
  );
  const kept = keep.flatMap((isKept, index) => (isKept ? [index] : []));
  const stack = kept
    .slice(1)
    .map((to, index): [number, number] => [kept[index] ?? 0, to]);
  while (stack.length > 0) {
    const [from, to] = stack.pop() ?? [0, 0];
    const first = points[from];
    const last = points[to];
    if (first === undefined || last === undefined) continue;
    let worst = -1;
    let worstAt = -1;
    for (let index = from + 1; index < to; index++) {
      const point = points[index];
      if (point === undefined) continue;
      const along =
        last[0] === first[0] ? 0 : (point[0] - first[0]) / (last[0] - first[0]);
      const off = Math.abs(
        point[1] - (first[1] + along * (last[1] - first[1])),
      );
      if (off > worst) {
        worst = off;
        worstAt = index;
      }
    }
    if (worst > tolerance) {
      keep[worstAt] = true;
      stack.push([from, worstAt], [worstAt, to]);
    }
  }
  return points.filter((_, index) => keep[index]);
}

/** watch/escapement.json's content, rounded so that it reads well. */
function escapementFile(ticks: readonly SolvedTick[]): object {
  // `+ 0` makes -0 into 0: JSON writes -0 as 0, and a file read back must
  // equal what was written (`--check`)
  const round = (value: number, places: number): number =>
    Number(value.toFixed(places)) + 0;
  const pairs = (points: Point2[]): number[][] =>
    points.map(([time, value]) => [round(time, 7), round(value, 5)]);
  return {
    format: 4,
    ticks: ticks.map((tick) => ({
      impulse: round(tick.impulse, 7),
      kick: round(tick.kick, 7),
      drop: round(tick.drop, 7),
      strike: round(tick.strike, 7),
      fork: pairs(tick.fork),
      beats: pairs(tick.beats),
    })),
  };
}

/** Throw if, outside the ticks, the jewel would push the fork off the
 *  bank where it stands: cut into it there. It must come into the notch,
 *  and leave it, free. */
function checkBetweenTicks(
  shapes: EscapementShapes,
  ticks: readonly [SolvedTick, SolvedTick],
  settings: MotionSettings,
): void {
  const { timing } = shapes.design;
  // a tick's start and end: its tables' first and last times
  const span = (tick: SolvedTick): [number, number] => [
    tick.fork[0]?.[0] ?? 0,
    tick.fork.at(-1)?.[0] ?? 0,
  ];
  const [firstStart, firstEnd] = span(ticks[0]);
  const [secondStart, secondEnd] = span(ticks[1]);
  const between: [number, number, number][] = [
    // [from, to (fractions of the period), the bank]
    [secondEnd - 1, firstStart, -timing.bank],
    [firstEnd, secondStart, timing.bank],
  ];
  for (const [from, to, bank] of between) {
    for (let time = from; time <= to; time += settings.step / timing.period) {
      const swing = balanceAngle(timing, time * timing.period);
      if (shapes.jewelHitsFork(swing, bank)) {
        throw new Error(
          `between the ticks, the jewel pushes the fork off its bank at swing ${swing.toFixed(2)}`,
        );
      }
    }
  }
}

/** Both ticks of the design. */
function solveEscapement(
  design: Design = DESIGN,
  settings: MotionSettings = MOTION_SETTINGS,
): [SolvedTick, SolvedTick] {
  const shapes = new EscapementShapes(design);
  const ticks: [SolvedTick, SolvedTick] = [
    solveTick(shapes, 0, settings),
    solveTick(shapes, 1, settings),
  ];
  checkBetweenTicks(shapes, ticks, settings);
  return ticks;
}

async function main(): Promise<void> {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: { check: { type: "boolean", default: false } },
  });
  if (positionals.length > 0) {
    console.error("usage: node art/escapement-motion.ts [--check]");
    process.exitCode = 2;
    return;
  }
  const wanted = escapementFile(solveEscapement());
  if (values.check) {
    const found: unknown = JSON.parse(await readFile(FILE, "utf8"));
    if (!isDeepStrictEqual(found, wanted)) {
      console.error(
        "watch/escapement.json is out of date: run node art/escapement-motion.ts",
      );
      process.exitCode = 1;
    }
    return;
  }
  await writeFile(FILE, `${JSON.stringify(wanted, null, 2)}\n`);
  console.log(`wrote ${FILE}`);
}

if (import.meta.main) await main();
