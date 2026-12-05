// Where one part of the escapement pushes another, at any moment of the
// mechanism: the Keeps Swinging slide's arrows, live (`watchPushes`; docs/watch.md,
// "The Keeps Swinging slide"). The escapement's phase at the moment (`phaseAt` in
// escapement.ts) says which parts push which (`PHASE_PUSHES`); this finds
// where the two parts touch, and the way of the push: at right angles to the
// face that is touched, into the part that is pushed. A push between a tooth
// and a stone also gives its line, from the contact to past the fork's pivot:
// the line shows whether the push can turn the fork; and, where the jewel
// does not touch the fork, its turn: the way that it turns the fork about the
// pivot.

import type { Point2 } from "../webgl/mesh.ts";
import {
  contains,
  distanceToSegment,
  edgesOf,
  placed,
} from "../webgl/polygon.ts";
import { slideProjection, worldOf } from "./callouts.ts";
import { balanceAngle } from "./design.ts";
import type { Design } from "./design.ts";
import { ESCAPEMENT, phaseAt, stopTime } from "./escapement.ts";
import type { EscapementPhase } from "./escapement.ts";
import {
  escapeWheelPath,
  forkShapes,
  JEWEL_FLAT_OFFSET,
  JEWEL_RADIUS,
  jewelPath,
} from "./escapement-shapes.ts";
import { polar } from "./shapes.ts";
import { arcArrowShape } from "./generate.ts";
import type { Watch } from "./generate.ts";
import type { Orbit } from "../webgl/orbit.ts";
import { pushesState } from "./state.ts";
import { Motion } from "./model.ts";

/** The parts that push or are pushed. */
export const PUSH_PARTS = ["tooth", "stone", "fork", "jewel", "pin"] as const;
export type PushPart = (typeof PUSH_PARTS)[number];

/** A push, as a slide names it: `by` pushes `on`. */
export interface Push {
  readonly by: PushPart;
  readonly on: PushPart;
}

/** "tooth on stone": a push's name, as a slide gives it. */
export function pushName(push: Push): string {
  return `${push.by} on ${push.on}`;
}

/** The pushes in each phase of the escapement. Where two parts push each
 *  other, the arrow is the push on the fork, as the fork is the part that
 *  the slide follows; but where the fork drives the jewel (`impulse`), the
 *  push on the jewel: that is where the energy goes. The drop has none: the
 *  fork moves on with the jewel, and nothing pushes it. A test checks that
 *  the parts touch throughout each phase (watch/pushes.test.ts).
 *
 *  Not an oversight: in the banking, the fork still touches the jewel, and
 *  the draw turns the fork onto it, so the fork pushes the jewel there too.
 *  But that push gives the jewel about 3% of what the impulse gives it, and
 *  an arrow on the jewel that comes back after the drop confused the user,
 *  who chose to leave it out (2026-12-04). */
const PHASE_PUSHES: Readonly<Record<EscapementPhase, readonly Push[]>> = {
  locked: [
    { by: "tooth", on: "stone" },
    { by: "pin", on: "fork" },
  ],
  unlock: [
    { by: "jewel", on: "fork" },
    { by: "tooth", on: "stone" },
  ],
  cross: [{ by: "tooth", on: "stone" }],
  impulse: [
    { by: "tooth", on: "stone" },
    { by: "fork", on: "jewel" },
  ],
  drop: [],
  banking: [{ by: "tooth", on: "stone" }],
};

/** The pushes at mechanism time `time` (s). */
export function pushesAt(design: Design, time: number): readonly Push[] {
  return PHASE_PUSHES[phaseAt(ESCAPEMENT, design.timing.period, time)];
}

/** The name of the turn, among the marks that a slide shows. */
export const TURN = "turn";
/** The name of the pushes' lines, among the marks that a slide shows. */
export const LINE = "line";

/** What a slide shows of the marks (`watchPushes`): all, or only the
 *  pushes named ("<part> on <part>"), their lines if it names `line`, and the
 *  turn if it names `turn`. */
export type PushesShown = "all" | readonly string[];

/** `shown`, checked: throws if a name is not a push, `line` or `turn`. */
export function checkShown(shown: PushesShown): PushesShown {
  if (shown !== "all") {
    for (const name of shown) if (name !== TURN && name !== LINE) pushOf(name);
  }
  return shown;
}

/** Whether `shown` shows `mark`'s arrow (`push`), its line and its turn. */
export function markShows(
  mark: PushMark,
  shown: PushesShown,
): { push: boolean; line: boolean; turn: boolean } {
  if (shown === "all") return { push: true, line: true, turn: true };
  const push = shown.includes(pushName(mark.push));
  return {
    push,
    line: push && shown.includes(LINE),
    turn: shown.includes(TURN),
  };
}

/** px of the world: two parts this close touch. */
const TOUCH = 0.05;
/** px of the world: the line of a push reaches this far past its nearest
 *  point to the fork's pivot. It starts at the contact. */
const LINE_PAST = 6;
/** Degrees: the sweep of every turn's arrow, at every radius: an arc
 *  farther from the pivot is bigger, as the line's arm is longer (up to
 *  `TURN_REACH`). The user chose 160 on 2026-12-04, with 120 to try if it
 *  looks too big. */
const TURN_SWEEP = 160;
/** The largest radius of a turn's arc, as a share of `lockArm`. Up to it,
 *  the arc is tangent to its line; a line farther from the pivot (after the
 *  let-off, 3.6 times as far) gets an arc at this radius. Not an
 *  oversight: an arc tangent to that line was nearly straight, along the
 *  line beside the push's arrow, and read as a second arrow, not a turn
 *  about the pivot. Each lock, and the banking (6.5 watch px), is within it. */
const TURN_REACH = 1.4;

/** "stone on tooth", as a push; throws for any other text. */
export function pushOf(text: string): Push {
  const [by, on, ...rest] = text.split(" on ");
  const part = (name: string | undefined): PushPart => {
    const found = PUSH_PARTS.find((each) => each === name);
    if (found === undefined) {
      throw new Error(
        `push "${text}": ${String(name)} should be one of ${PUSH_PARTS.join(", ")}`,
      );
    }
    return found;
  };
  if (rest.length > 0) throw new Error(`push "${text}": one "on"`);
  return { by: part(by), on: part(on) };
}

/** A contact, in the world's plan: where, and the unit way of the push on
 *  the part that is pushed. */
interface Contact {
  readonly at: Point2;
  readonly way: Point2;
  readonly gap: number;
}

/** The unit normal of an edge, on the side of `polygon` that `inside`
 *  says: into it (true), or out of it (false). */
function normalOf(
  [start, end]: readonly [Point2, Point2],
  polygon: readonly Point2[],
  inside: boolean,
): Point2 {
  const length = Math.hypot(end[0] - start[0], end[1] - start[1]);
  const normal: Point2 = [
    -(end[1] - start[1]) / length,
    (end[0] - start[0]) / length,
  ];
  const middle: Point2 = [(start[0] + end[0]) / 2, (start[1] + end[1]) / 2];
  const probe: Point2 = [
    middle[0] + normal[0] * 0.01,
    middle[1] + normal[1] * 0.01,
  ];
  return contains(polygon, probe) === inside
    ? normal
    : [-normal[0], -normal[1]];
}

/** No contact: farther than any. */
const NO_CONTACT: Contact = { at: [0, 0], way: [0, 0], gap: Infinity };

/** px of the world: contacts this much farther than the nearest share the
 *  push with it, the more the nearer. Where two faces lie flat on each
 *  other, the nearest corner would jump from one end of the touch to the
 *  other as they tilt; where a corner passes over a corner, the push's way
 *  would turn in one frame. Shared, the arrow moves smoothly. */
const SHARE = TOUCH;

/** Where `by` touches `on`, closed polygons, and the way that it pushes:
 *  a corner of one on an edge of the other, or, where several are near
 *  each other in gap, their mean (`SHARE`). */
function contactOf(by: readonly Point2[], on: readonly Point2[]): Contact {
  // a corner of `by` on an edge of `on`: the push is into `on`; a corner
  // of `on` on an edge of `by`: the push is out of `by`
  const pairs = [
    { corners: by, outline: on, into: true },
    { corners: on, outline: by, into: false },
  ] as const;
  let nearest = Infinity;
  for (const { corners, outline } of pairs) {
    for (const [start, end] of edgesOf(outline)) {
      for (const corner of corners) {
        nearest = Math.min(nearest, distanceToSegment(corner, start, end));
      }
    }
  }
  let weights = 0;
  const at: [number, number] = [0, 0];
  const way: [number, number] = [0, 0];
  for (const { corners, outline, into } of pairs) {
    for (const edge of edgesOf(outline)) {
      for (const corner of corners) {
        const gap = distanceToSegment(corner, edge[0], edge[1]);
        const weight = 1 - (gap - nearest) / SHARE;
        if (!(weight > 0)) continue;
        const normal = normalOf(edge, outline, into);
        weights += weight;
        at[0] += weight * corner[0];
        at[1] += weight * corner[1];
        way[0] += weight * normal[0];
        way[1] += weight * normal[1];
      }
    }
  }
  if (weights === 0) return NO_CONTACT;
  const length = Math.hypot(...way);
  return {
    at: [at[0] / weights, at[1] / weights],
    way: [way[0] / length, way[1] / length],
    gap: nearest,
  };
}

/** A round part, or the round of a part: a circle, less what a flat cuts
 *  off. */
interface Round {
  readonly centre: Point2;
  readonly radius: number;
  /** The flat: it cuts off the circle beyond `offset` from the centre
   *  along the unit `way`; `null`: none. */
  readonly flat: { readonly way: Point2; readonly offset: number } | null;
}

/** The escapement's parts in the world's plan, at mechanism time `time`:
 *  each as the closed polygons that it may touch with (`outlines`), and a
 *  part with a round (the jewel's D, the banking pins) as its circles too
 *  (`rounds`). A round's contact is found from its circle, not its
 *  polygon: a polygon's corners would make the contact jump from one to
 *  the next as the round rolls along a face. */
interface Parts {
  readonly outlines: Record<PushPart, Point2[][]>;
  readonly rounds: Partial<Record<PushPart, Round[]>>;
}

function partsAt(design: Design, motion: Motion, time: number): Parts {
  const { escape } = design.train;
  const wheel = placed(
    firstContour(escapeWheelPath(design).contours()),
    motion.beats(time) * escape.step,
    worldOf(design, escape.arbor),
  );
  const pivot = worldOf(design, design.fork.pivot);
  const fork = forkShapes(design, motion.forkAngle(time), pivot);
  const swing = balanceAngle(design.timing, time);
  const balance = worldOf(design, design.balance.arbor);
  const jewel = placed(
    firstContour(jewelPath(design).contours()),
    swing,
    balance,
  );
  // the D of jewelPath, turned with the balance
  const { impulsePinRadius, pinDirection } = design.balance;
  const jewelRound: Round = {
    centre: polar(impulsePinRadius, pinDirection + swing, balance),
    radius: JEWEL_RADIUS,
    flat: { way: polar(1, pinDirection + swing), offset: JEWEL_FLAT_OFFSET },
  };
  const { bankingPins, bankingPinRadius, heading } = design.fork;
  const pins = placed(bankingPins, heading, pivot).map((centre): Round => ({
    centre,
    radius: bankingPinRadius,
    flat: null,
  }));
  return {
    outlines: {
      tooth: [wheel],
      stone: [...fork.stones],
      fork: [fork.outline],
      jewel: [jewel],
      pin: [],
    },
    rounds: { jewel: [jewelRound], pin: pins },
  };
}

/** Where `round` touches the closed polygon `outline`, and the way of the
 *  push: from the circle's centre to the outline's nearest point, out of
 *  the round if it pushes (`pushes`), else into it; `null` if that point
 *  is on the part of the circle that its flat cuts off. */
function roundContact(
  round: Round,
  outline: readonly Point2[],
  pushes: boolean,
): Contact | null {
  let best: Contact | null = null;
  const [x, y] = round.centre;
  for (const [start, end] of edgesOf(outline)) {
    const edgeX = end[0] - start[0];
    const edgeY = end[1] - start[1];
    const along = Math.min(
      1,
      Math.max(
        0,
        ((x - start[0]) * edgeX + (y - start[1]) * edgeY) /
          (edgeX * edgeX + edgeY * edgeY),
      ),
    );
    const at: Point2 = [start[0] + along * edgeX, start[1] + along * edgeY];
    const distance = Math.hypot(at[0] - x, at[1] - y);
    const gap = distance - round.radius;
    if (best !== null && gap >= best.gap) continue;
    const { flat } = round;
    if (
      flat !== null &&
      (at[0] - x) * flat.way[0] + (at[1] - y) * flat.way[1] > flat.offset
    ) {
      continue;
    }
    const out: Point2 = [(at[0] - x) / distance, (at[1] - y) / distance];
    best = { at, way: pushes ? out : [-out[0], -out[1]], gap };
  }
  return best;
}

function firstContour(
  contours: readonly { readonly points: Point2[] }[],
): Point2[] {
  const [first] = contours;
  if (first === undefined) throw new Error("a shape with no outline");
  return first.points;
}

/** A push between a tooth and a stone: its line shows if it can turn the
 *  fork. A push of the jewel or a pin turns it, or holds it, far from the
 *  pivot, so a line through it would show nothing. */
function stonePush(push: Push): boolean {
  const parts = [push.by, push.on];
  return parts.includes("stone") && parts.includes("tooth");
}

/** The way that a push turns the fork about its pivot, and the curved
 *  arrow that shows it. */
export interface PushTurn {
  /** Whether the push turns the fork clockwise on the slide. */
  readonly clockwise: boolean;
  /** Watch px: the radius of the arrow's arc: the line's `arm`, so that
   *  the arc is tangent to the line, to show that the line turns the fork;
   *  but no more than `TURN_REACH` of the lock's arm. */
  readonly radius: number;
  /** Slide px: the arrow's shaft, a line from its tail, and its head
   *  (`arcArrowShape`), drawn in the plan about the pivot and projected, so
   *  that at a tilt the arc is an ellipse, as the pivot's circle is. Its
   *  middle is on the line's nearest point to the pivot. */
  readonly shaft: readonly Point2[];
  readonly head: readonly [Point2, Point2, Point2];
}

/** A push's line, through the contact. */
export interface PushLine {
  /** Slide px: from the contact to past the line's nearest point to the
   *  fork's pivot. */
  readonly ends: readonly [Point2, Point2];
  /** Watch px: the line's distance from the pivot, in the plan. */
  readonly arm: number;
}

/** A push's arrow, its line and its turn, in slide px. */
export interface PushMark {
  readonly push: Push;
  /** Where the parts touch. */
  readonly at: Point2;
  /** The unit way of the push, on the slide. */
  readonly way: Point2;
  /** The push's line: for a push between a tooth and a stone; else
   *  `null`. */
  readonly line: PushLine | null;
  /** The way that the push turns the fork: for a push between a tooth and
   *  a stone, where the jewel does not touch the fork; else `null`. At a
   *  lock it shows why the push does not turn the fork off its pin; after
   *  the let-off, the tooth alone turns it. Where the jewel pushes the
   *  fork, or the fork the jewel, the fork turns as both make it, and a
   *  turn of the tooth's push alone would point against the turn that the
   *  picture shows. */
  readonly turn: PushTurn | null;
}

/** The contact of `push` among `parts`: the nearest of its parts' pairs. */
function contactIn(parts: Parts, push: Push): Contact {
  const { outlines, rounds } = parts;
  const found: Contact[] = [];
  // a round's circle on the other part's outline
  for (const [round, other, pushes] of [
    [push.by, push.on, true],
    [push.on, push.by, false],
  ] as const) {
    for (const circle of rounds[round] ?? []) {
      for (const outline of outlines[other]) {
        const contact = roundContact(circle, outline, pushes);
        if (contact) found.push(contact);
      }
    }
  }
  // where no round touches (a flat cuts the circle off there), the
  // outlines
  if (!found.some((contact) => contact.gap < TOUCH)) {
    for (const by of outlines[push.by]) {
      for (const on of outlines[push.on]) found.push(contactOf(by, on));
    }
  }
  return found.reduce(
    (best, each) => (each.gap < best.gap ? each : best),
    NO_CONTACT,
  );
}

/** Watch px: the distance from the fork's pivot to the line of `contact`'s
 *  push, and the line's nearest point to the pivot, as an offset from
 *  `at` along the push's way. */
function lineOf(
  contact: Contact,
  pivot: Point2,
): { arm: number; along: number; nearest: Point2 } {
  const { at, way } = contact;
  const along = (pivot[0] - at[0]) * way[0] + (pivot[1] - at[1]) * way[1];
  const nearest: Point2 = [
    at[0] + way[0] * along - pivot[0],
    at[1] + way[1] * along - pivot[1],
  ];
  return { arm: Math.hypot(...nearest), along, nearest };
}

/** Watch px: the tooth's line's distance from the fork's pivot, at the
 *  stop `locked`: the measure of `TURN_REACH`. */
export function lockArm(watch: Watch): number {
  const { design } = watch;
  const time = stopTime(ESCAPEMENT, design.timing.period, "locked");
  const parts = partsAt(design, new Motion(watch), time);
  const contact = contactIn(parts, { by: "tooth", on: "stone" });
  return lineOf(contact, worldOf(design, design.fork.pivot)).arm;
}

/** The marks of the pushes at any moment of the mechanism, on a slide
 *  whose projection is `onSlide`: the plan to slide px. */
export class PushMarker {
  private readonly design: Design;
  private readonly motion: Motion;
  private readonly onSlide: (point: Point2) => Point2;
  private readonly pivot: Point2;
  /** Watch px: the lock's arm, the measure of `TURN_REACH` (`lockArm`). */
  private readonly lockArm: number;

  constructor(watch: Watch, onSlide: (point: Point2) => Point2) {
    this.design = watch.design;
    this.motion = new Motion(watch);
    this.onSlide = onSlide;
    this.pivot = worldOf(watch.design, watch.design.fork.pivot);
    this.lockArm = lockArm(watch);
  }

  /** The marks at mechanism time `time` (s). A push whose parts do not
   *  touch there has none; a test makes sure that there is no such push. */
  marksAt(time: number): PushMark[] {
    const { onSlide, pivot } = this;
    const pushes = pushesAt(this.design, time);
    const parts = partsAt(this.design, this.motion, time);
    const freeOfJewel = !pushes.some(
      (push) => push.by === "jewel" || push.on === "jewel",
    );
    return pushes.flatMap((push): PushMark[] => {
      const contact = contactIn(parts, push);
      if (!(contact.gap < TOUCH)) return [];
      const { at, way } = contact;
      const ahead: Point2 = [at[0] + way[0], at[1] + way[1]];
      const [x, y] = onSlide(at);
      const [aheadX, aheadY] = onSlide(ahead);
      const length = Math.hypot(aheadX - x, aheadY - y);
      const onWay: Point2 = [(aheadX - x) / length, (aheadY - y) / length];
      if (!stonePush(push)) {
        return [{ push, at: [x, y], way: onWay, line: null, turn: null }];
      }
      const { arm, along, nearest } = lineOf(contact, pivot);
      const sign = Math.sign(along) || 1;
      const end: Point2 = [
        at[0] + way[0] * (along + sign * LINE_PAST),
        at[1] + way[1] * (along + sign * LINE_PAST),
      ];
      const line: PushLine = { ends: [onSlide(at), onSlide(end)], arm };
      return [
        {
          push,
          at: [x, y],
          way: onWay,
          line,
          turn: freeOfJewel
            ? this.turnOf(contact, nearest, [x, y], onWay)
            : null,
        },
      ];
    });
  }

  /** The turn of `contact`'s push, whose line's nearest point to the pivot
   *  is `nearest` from the pivot; `at` and `way` on the slide. The arc is
   *  tangent to the line there, its radius the line's arm, up to
   *  `TURN_REACH`. */
  private turnOf(
    contact: Contact,
    nearest: Point2,
    at: Point2,
    way: Point2,
  ): PushTurn {
    const { onSlide, pivot, lockArm } = this;
    const centre = onSlide(pivot);
    const radius = Math.min(Math.hypot(...nearest), TURN_REACH * lockArm);
    // a positive cross product of the arm and the push turns to growing
    // angles: in the plan, and on the slide, where y runs down, clockwise
    const sense = Math.sign(
      (contact.at[0] - pivot[0]) * contact.way[1] -
        (contact.at[1] - pivot[1]) * contact.way[0],
    );
    const { shaft, head } = arcArrowShape(
      pivot,
      radius,
      (Math.atan2(nearest[1], nearest[0]) * 180) / Math.PI,
      sense,
      TURN_SWEEP,
    );
    return {
      clockwise:
        (at[0] - centre[0]) * way[1] - (at[1] - centre[1]) * way[0] > 0,
      radius,
      shaft: shaft.map(onSlide),
      head: [onSlide(head[0]), onSlide(head[1]), onSlide(head[2])],
    };
  }
}

/** The projection of the slide whose frontmatter is `frontmatter` onto its
 *  slide px, for the pushes: the plan at the fork's top. With `orbit`, as
 *  `slideProjection`. */
export function pushProjection(
  watch: Watch,
  frontmatter: Record<string, unknown>,
  orbit?: Orbit,
): (point: Point2) => Point2 {
  const shown = slideProjection(watch, frontmatter, orbit);
  const top = watch.escapementTops.fork;
  return (point) => shown(point, top);
}

/** The pushes' layer at `clicks`, while the slide shows the arrows
 *  (`watchPushes`) and the watch shows (`shown`): its marker for the
 *  slide's view, and what it shows; else `undefined`. With `orbit`, as
 *  `slideProjection`. Throws if the slide names a push that is not one. */
export function pushesLayerAt(
  watch: Watch,
  frontmatter: Record<string, unknown>,
  clicks: number,
  shown: boolean,
  orbit?: Orbit,
): { marker: PushMarker; names: PushesShown } | undefined {
  const names = pushesState(frontmatter, clicks);
  if (names === null || !shown) return undefined;
  return {
    marker: new PushMarker(watch, pushProjection(watch, frontmatter, orbit)),
    names: checkShown(names),
  };
}
