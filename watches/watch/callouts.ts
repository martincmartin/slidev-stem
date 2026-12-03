// Where the Escapement slide's and the Gears slide's callouts point: points on
// the watch, in a pose, where the slide's view shows them. The slide places
// each callout's label; its leader ends here, so the leaders follow the design
// and the view (docs/watch.md, "The Escapement slide" and "The Gears slide").

import { at } from "../webgl/checked.ts";
import type { Point2 } from "../webgl/mesh.ts";
import { limitedOrbit, NO_ORBIT } from "../webgl/orbit.ts";
import { distanceToSegment, edgesOf } from "../webgl/polygon.ts";
import type { Orbit } from "../webgl/orbit.ts";
import { slidePoint } from "../webgl/renderer.ts";
import { landingStone, startBank } from "./design.ts";
import type { Design } from "./design.ts";
import {
  forkShapes,
  JEWEL_FLAT_OFFSET,
  JEWEL_RADIUS,
} from "./escapement-shapes.ts";
import type { ForkShapes } from "./escapement-shapes.ts";
import type { Watch } from "./generate.ts";
import { degrees } from "../webgl/math.ts";
import { polar } from "./shapes.ts";
import { stageState, tickTockState, watchState } from "./state.ts";
import { pinionTip } from "./teeth.ts";

/** Points on a tip circle (the escape wheel's, or a gear's on the Gears
 *  slide), for a leader that ends outside. */
const TIP_POINTS = 120;
/** In slide px: how far outside its part the wheel's and the pallet's leaders
 *  end (the callout's `stop`, with `clear`). */
export const LEADER_GAP = 10;
/** In px: the gap between a label's word and the start of its leader. */
export const WORD_GAP = 4;
/** A callout's type: the theme's sans, IBM Plex Sans, at this size (px) and
 *  line height (components/WatchCallout.vue; the Escapement slide's ghost
 *  key, components/GhostKey.vue, has the same type). */
export const LABEL_SIZE = 28;
export const LABEL_LINE_HEIGHT = 1.2;

/** A tip circle of `radius` about `centre` (world xy), at height `z`, as
 *  `shown` projects it to the slide. */
function tipCircle(
  shown: (point: Point2, z: number) => Point2,
  radius: number,
  centre: Point2,
  z: number,
): Point2[] {
  return Array.from({ length: TIP_POINTS }, (_, index) =>
    shown(polar(radius, (360 * index) / TIP_POINTS, centre), z),
  );
}

/** Where a straight leader from the centre of a box (`width` by `height`)
 *  to `to` leaves the box, grown by WORD_GAP: on the side that faces `to`
 *  (stem/docs/illustrations.md, "Leaders"). */
export function straightStart(
  centre: Readonly<Point2>,
  width: number,
  height: number,
  to: Readonly<Point2>,
): Point2 {
  const [dx, dy] = [to[0] - centre[0], to[1] - centre[1]];
  const reach = Math.min(
    dx === 0 ? Infinity : (width / 2 + WORD_GAP) / Math.abs(dx),
    dy === 0 ? Infinity : (height / 2 + WORD_GAP) / Math.abs(dy),
  );
  return [centre[0] + dx * reach, centre[1] + dy * reach];
}

/** In slide px. */
export interface EscapementMarks {
  /** The escape wheel's arbor, on the wheel's face: where its leader aims. */
  readonly escape: Point2;
  /** Where the pallet's leader aims (`palletAim`), on the fork's top. */
  readonly pallet: Point2;
  /** The impulse jewel's deepest point, on its top, with the balance at rest
   *  (in the fork's mouth): the centre of the largest circle inside the D,
   *  midway between its flat and the far side of its arc. */
  readonly jewel: Point2;
  /** The outlines that the pallet's leader ends outside: the fork at
   *  either bank, then its stones at either bank. */
  readonly forkOutlines: readonly (readonly Point2[])[];
  /** The escape wheel's tip circle, which the wheel's leader ends outside. */
  readonly escapeTips: readonly Point2[];
}

/** Where the segment a-b crosses the segment c-d, as the fraction of the way
 *  from a to b; `undefined` if they do not cross. */
function crossingAlong(
  [a, b]: readonly [Point2, Point2],
  [c, d]: readonly [Point2, Point2],
): number | undefined {
  const denominator =
    (b[0] - a[0]) * (d[1] - c[1]) - (b[1] - a[1]) * (d[0] - c[0]);
  if (denominator === 0) return undefined;
  const along =
    ((c[0] - a[0]) * (d[1] - c[1]) - (c[1] - a[1]) * (d[0] - c[0])) /
    denominator;
  const across =
    ((c[0] - a[0]) * (b[1] - a[1]) - (c[1] - a[1]) * (b[0] - a[0])) /
    denominator;
  return along >= 0 && along <= 1 && across >= 0 && across <= 1
    ? along
    : undefined;
}

/** Where the segment from `start` to `end` first meets one of `outlines`
 *  (closed polygons), as the fraction of the way; `undefined` if it meets
 *  none. */
export function firstCrossing(
  start: Point2,
  end: Point2,
  outlines: readonly (readonly Point2[])[],
): number | undefined {
  const found = outlines
    .flatMap((outline) =>
      edgesOf(outline).map((edge) => crossingAlong([start, end], edge)),
    )
    .filter((along) => along !== undefined);
  return found.length > 0 ? Math.min(...found) : undefined;
}

/** The fork's outline and stones in the world's plan, turned `bank` degrees
 *  from its centre line. */
function forkInWorld(design: Design, bank: number): ForkShapes {
  return forkShapes(design, bank, worldOf(design, design.fork.pivot));
}

/** The fork in the world at each end of its swing: where the first tick
 *  window turns it to, and where the second does. */
export function forkAtBanks(design: Design): [ForkShapes, ForkShapes] {
  const { bank } = design.timing;
  return [
    forkInWorld(design, -startBank(0, bank)),
    forkInWorld(design, -startBank(1, bank)),
  ];
}

/** Where the pallet's leader aims, in the world's plan; it ends outside the
 *  fork, on the way there. On the fork's outline, the lowest corner is the
 *  far corner of the lower stone's cup, and B is the corner before it: the
 *  arm's outer corner, where its back turns toward the cup. A is the first
 *  corner after the lowest where the outline turns inward, sharply: where
 *  the lower stone meets the cup. The aim is halfway between A at its
 *  leftmost and B at its rightmost, over the fork's swing, and at least
 *  AIM_INSIDE above the arm's bottom at both banks. */
function palletAim(design: Design): Point2 {
  const { outline } = forkInWorld(design, 0);
  const atBanks = forkAtBanks(design);
  const count = outline.length;
  const corner = (index: number): Point2 =>
    at(outline, (index + count) % count);
  /** Degrees; the sign says which way the outline turns. */
  const turnAt = (index: number): number => {
    const [before, here, after] = [
      corner(index - 1),
      corner(index),
      corner(index + 1),
    ];
    const into = [here[0] - before[0], here[1] - before[1]];
    const out = [after[0] - here[0], after[1] - here[1]];
    return degrees(
      Math.atan2(
        at(into, 0) * at(out, 1) - at(into, 1) * at(out, 0),
        at(into, 0) * at(out, 0) + at(into, 1) * at(out, 1),
      ),
    );
  };
  const lowest = outline.reduce(
    (best, point, index) => (point[1] > at(outline, best)[1] ? index : best),
    0,
  );
  // the lowest corner turns outward: its sign is the sign of an outward turn
  const outward = Math.sign(turnAt(lowest));
  const bIndex = lowest - 1;
  if (Math.sign(turnAt(bIndex)) !== outward) {
    throw new Error("B is not an outward turn");
  }
  let aIndex = lowest + 1;
  while (!(-outward * turnAt(aIndex) > 45)) {
    aIndex++;
    if (aIndex > lowest + count)
      throw new Error("no inward turn after the bottom");
  }
  const swung = (index: number): Point2[] =>
    atBanks.map((fork) => at(fork.outline, (index + count) % count));
  const leftmost = swung(aIndex).reduce((best, point) =>
    point[0] < best[0] ? point : best,
  );
  const rightmost = swung(bIndex).reduce((best, point) =>
    point[0] > best[0] ? point : best,
  );
  const x = (leftmost[0] + rightmost[0]) / 2;
  const y = (leftmost[1] + rightmost[1]) / 2;
  // the arm swings further than it is wide: keep the aim above its bottom
  // at both banks
  const reach = 1000;
  const bottoms = atBanks.map((fork) => {
    const along = firstCrossing([x, y + reach], [x, y - reach], [fork.outline]);
    if (along === undefined) throw new Error("the aim misses the fork");
    return y + reach - 2 * reach * along;
  });
  return [x, Math.min(y, ...bottoms.map((bottom) => bottom - AIM_INSIDE))];
}

/** px: how far the pallet's aim is inside the arm's bottom, at least. */
const AIM_INSIDE = 1;

/** A point of the design (from the watch centre) in the world. */
function worldOf(design: Design, [x, y]: Point2): Point2 {
  return [design.watchCentre[0] + x, design.watchCentre[1] + y];
}

/** Where the slide whose frontmatter is `frontmatter` shows a point of the
 *  world's plan at height `z`, with its view and its angles. Throws if the
 *  slide shows no watch. */
function slideProjection(
  watch: Watch,
  frontmatter: Record<string, unknown>,
  orbit: Orbit = NO_ORBIT,
): (point: Point2, z: number) => Point2 {
  const state = watchState(frontmatter, 0);
  if (!state) throw new Error("a slide's callouts need an `art:`");
  const stage = stageState(watch, state);
  const pose = { ...stage, orbit: limitedOrbit(stage, orbit) };
  return (point, z) =>
    slidePoint(pose, watch.scene.slide, [point[0], point[1], z]);
}

/** The impulse jewel's deepest point in the world's plan, with the balance
 *  at `swing` degrees: the centre of the largest circle inside the D. The D
 *  runs from JEWEL_RADIUS behind its centre to JEWEL_FLAT_OFFSET in front of
 *  it, along pinDirection. */
function jewelPoint(design: Design, swing: number): Point2 {
  return polar(
    design.balance.impulsePinRadius + (JEWEL_FLAT_OFFSET - JEWEL_RADIUS) / 2,
    design.balance.pinDirection + swing,
    worldOf(design, design.balance.arbor),
  );
}

/** In slide px: where a tooth of the escape wheel strikes a pallet stone,
 *  and the way a sound goes out from there (a unit vector). */
export interface Strike {
  readonly at: Point2;
  readonly away: Point2;
}

/** The distance from `point` to the nearest edge of a closed polygon. */
export function distanceToOutline(
  point: Point2,
  outline: readonly Point2[],
): number {
  return Math.min(
    ...edgesOf(outline).map(([start, end]) =>
      distanceToSegment(point, start, end),
    ),
  );
}

/** In the world's plan: where a tooth of the escape wheel lands on a pallet
 *  stone in each tick window (`Tick.strike` in escapement.ts), one for each
 *  window: the locking corner of the tooth that lands, with the train one
 *  beat on. The first window turns the fork to the bank where the entry
 *  stone locks; the second, to where the exit stone does. The fork is still
 *  short of its bank when the tooth lands, but a stone's locking face is an
 *  arc about the pivot through that corner, so the corner is on it at
 *  either. */
export function toothDrops(design: Design): [Point2, Point2] {
  const { escape } = design.train;
  const arbor = worldOf(design, escape.arbor);
  const atBanks = forkAtBanks(design);
  const drop = (window: 0 | 1): Point2 => {
    // as escapeOutline places the corners, turned as the model turns the
    // wheel
    const corners = Array.from({ length: escape.teeth }, (_, index) =>
      polar(
        escape.outer - design.escapeTooth.rise,
        design.escapePhase -
          (index * 360) / escape.teeth +
          escape.step * (window + 1),
        arbor,
      ),
    );
    const stone = atBanks[window].stones[landingStone(window)];
    return corners.reduce((best, corner) =>
      distanceToOutline(corner, stone) < distanceToOutline(best, stone)
        ? corner
        : best,
    );
  };
  return [drop(0), drop(1)];
}

/** Where "tick" and "tock" strike at `clicks`, while the slide shows the
 *  words (`watchTickTock`) and the watch shows (`shown`); else `undefined`.
 *  With `orbit`, as `stoneStrikes`. */
export function tickTockAt(
  watch: Watch,
  frontmatter: Record<string, unknown>,
  clicks: number,
  shown: boolean,
  orbit: Orbit = NO_ORBIT,
): { strikes: [Strike, Strike] } | undefined {
  return tickTockState(frontmatter, clicks) && shown
    ? { strikes: stoneStrikes(watch, frontmatter, orbit) }
    : undefined;
}

/** The strikes on the slide whose frontmatter is `frontmatter`, one for each
 *  tick window (`StrikeTime.window` in model.ts): where a tooth of the
 *  escape wheel lands on a pallet stone (`toothDrops`), on the wheel's top.
 *  Each sound goes straight out from the wheel's arbor, through its strike:
 *  the tooth makes it. With `orbit`, a reader's turn of an article's figure
 *  (webgl/orbit.ts): the strikes where the turned watch shows them. */
export function stoneStrikes(
  watch: Watch,
  frontmatter: Record<string, unknown>,
  orbit: Orbit = NO_ORBIT,
): [Strike, Strike] {
  const shown = slideProjection(watch, frontmatter, orbit);
  const { design, escapementTops: tops } = watch;
  const { escape } = design.train;
  const arbor = shown(worldOf(design, escape.arbor), tops.escape);
  const strike = (drop: Point2): Strike => {
    const at = shown(drop, tops.escape);
    const [x, y] = [at[0] - arbor[0], at[1] - arbor[1]];
    const length = Math.hypot(x, y);
    // edge-on, a strike can be in line with the arbor: the sound goes up
    if (length < 1e-6) return { at, away: [0, -1] };
    return { at, away: [x / length, y / length] };
  };
  const [first, second] = toothDrops(design);
  return [strike(first), strike(second)];
}

/** The marks for the slide whose frontmatter is `frontmatter`: its view and
 *  its tilt. Throws if the slide shows no watch. */
export function escapementMarks(
  watch: Watch,
  frontmatter: Record<string, unknown>,
): EscapementMarks {
  const shown = slideProjection(watch, frontmatter);
  const { design, escapementTops: tops } = watch;
  const world = (point: Point2): Point2 => worldOf(design, point);
  const { escape } = design.train;
  const escapeArbor = world(escape.arbor);
  const atBanks = forkAtBanks(design);

  return {
    escape: shown(escapeArbor, tops.escape),
    pallet: shown(palletAim(design), tops.fork),
    jewel: shown(jewelPoint(design, 0), tops.jewel),
    forkOutlines: [
      ...atBanks.map((fork) => fork.outline),
      ...atBanks.flatMap((fork) => fork.stones),
    ].map((outline) => outline.map((point) => shown(point, tops.fork))),
    escapeTips: tipCircle(shown, escape.outer, escapeArbor, tops.escape),
  };
}

/** In slide px. */
export interface GearsMarks {
  /** The escape pinion's arbor and the fourth wheel's: where their leaders
   *  aim. */
  readonly pinion: Point2;
  readonly wheel: Point2;
  /** The tip circles that the leaders end outside. */
  readonly pinionTips: readonly Point2[];
  readonly wheelTips: readonly Point2[];
}

/** The Gears slide's marks, for the slide whose frontmatter is `frontmatter`:
 *  its view and its tilt. The gears turn, so the leaders aim at the arbors
 *  and end outside the tip circles, which do not move. Throws if the slide
 *  shows no watch. */
export function gearsMarks(
  watch: Watch,
  frontmatter: Record<string, unknown>,
): GearsMarks {
  const shown = slideProjection(watch, frontmatter);
  const { design, gearsTop: top } = watch;
  const { fourth, escape } = design.train;
  const pinionArbor = worldOf(design, escape.arbor);
  const wheelArbor = worldOf(design, fourth.arbor);
  return {
    pinion: shown(pinionArbor, top),
    wheel: shown(wheelArbor, top),
    pinionTips: tipCircle(shown, pinionTip(escape), pinionArbor, top),
    wheelTips: tipCircle(shown, fourth.outer, wheelArbor, top),
  };
}

/** The Gear Train slide's centre wheel, in its unchanged train view. Its
 *  final callout ends outside the wheel's tip circle. */
export function gearTrainMarks(
  watch: Watch,
  frontmatter: Record<string, unknown>,
): Pick<GearsMarks, "wheel" | "wheelTips"> {
  const shown = slideProjection(watch, frontmatter);
  const { centre } = watch.design.train;
  const arbor = worldOf(watch.design, centre.arbor);
  return {
    wheel: shown(arbor, watch.centreTop),
    wheelTips: tipCircle(shown, centre.outer, arbor, watch.centreTop),
  };
}
