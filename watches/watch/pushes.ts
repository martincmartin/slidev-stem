// Where one part of the escapement pushes another, at a stop of slow motion
// (`watchSlow`): the Energy slide's arrows (docs/watch.md, "The Energy
// slide"). A slide names each push as "<part> on <part>"; this finds where
// the two parts touch at the stop, and the way of the push: at right angles
// to the face that is touched, into the part that is pushed. A push between
// a tooth and a stone also gives its line, from the contact to past the
// fork's pivot: the line shows whether the push can turn the fork.

import { check, isRecord } from "../webgl/checked.ts";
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
import { ESCAPEMENT, SLOW_STOPS, stopTime } from "./escapement.ts";
import type { SlowStop } from "./escapement.ts";
import { escapeWheelPath, forkShapes, jewelPath } from "./escapement-shapes.ts";
import type { Watch } from "./generate.ts";
import { Motion } from "./model.ts";

/** The parts that push or are pushed. */
export const PUSH_PARTS = ["tooth", "stone", "fork", "jewel", "pin"] as const;
export type PushPart = (typeof PUSH_PARTS)[number];

/** A push, as a slide names it: `by` pushes `on`. */
export interface Push {
  readonly by: PushPart;
  readonly on: PushPart;
}

/** px of the world: two parts this close touch. */
const TOUCH = 0.05;
/** px of the world: a pin is drawn as this many sides. */
const PIN_SIDES = 32;
/** px of the world: the line of a push reaches this far past its nearest
 *  point to the fork's pivot, and this far back from the contact. */
const LINE_PAST = 6;
const LINE_BACK = 3;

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

/** Where `by` touches `on`, closed polygons, and the way that it pushes:
 *  a corner of one on an edge of the other. */
function contactOf(by: readonly Point2[], on: readonly Point2[]): Contact {
  let best: Contact = { at: [0, 0], way: [0, 0], gap: Infinity };
  // a corner of `by` on an edge of `on`: the push is into `on`
  for (const edge of edgesOf(on)) {
    for (const corner of by) {
      const gap = distanceToSegment(corner, edge[0], edge[1]);
      if (gap < best.gap) {
        best = { at: corner, way: normalOf(edge, on, true), gap };
      }
    }
  }
  // a corner of `on` on an edge of `by`: the push is out of `by`
  for (const edge of edgesOf(by)) {
    for (const corner of on) {
      const gap = distanceToSegment(corner, edge[0], edge[1]);
      if (gap < best.gap) {
        best = { at: corner, way: normalOf(edge, by, false), gap };
      }
    }
  }
  return best;
}

/** The escapement's outlines in the world's plan, at mechanism time
 *  `time`: each part as the closed polygons that it may touch with. */
function partsAt(
  design: Design,
  motion: Motion,
  time: number,
): Record<PushPart, Point2[][]> {
  const { escape } = design.train;
  const wheel = placed(
    firstContour(escapeWheelPath(design).contours()),
    motion.beats(time) * escape.step,
    worldOf(design, escape.arbor),
  );
  const pivot = worldOf(design, design.fork.pivot);
  const fork = forkShapes(design, motion.forkAngle(time), pivot);
  const swing = balanceAngle(design.timing, time);
  const jewel = placed(
    firstContour(jewelPath(design).contours()),
    swing,
    worldOf(design, design.balance.arbor),
  );
  const { bankingPins, bankingPinRadius, heading } = design.fork;
  const pins = placed(bankingPins, heading, pivot).map(([x, y]) =>
    Array.from({ length: PIN_SIDES }, (_, index): Point2 => {
      const angle = (2 * Math.PI * index) / PIN_SIDES;
      return [
        x + bankingPinRadius * Math.cos(angle),
        y + bankingPinRadius * Math.sin(angle),
      ];
    }),
  );
  return {
    tooth: [wheel],
    stone: [...fork.stones],
    fork: [fork.outline],
    jewel: [jewel],
    pin: pins,
  };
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

/** A push's arrow and its line, in slide px. */
export interface PushMark {
  readonly push: Push;
  /** Where the parts touch. */
  readonly at: Point2;
  /** The unit way of the push, on the slide. */
  readonly way: Point2;
  /** The push's line through the contact, to past its nearest point to the
   *  fork's pivot: for a push between a tooth and a stone; else `null`. */
  readonly line: readonly [Point2, Point2] | null;
}

/** The slide's pushes at each stop (`pushes:` in its frontmatter): for a
 *  stop of `SLOW_STOPS`, a list of "<part> on <part>". Throws if it is not
 *  that. */
export function pushesOf(
  frontmatter: Record<string, unknown>,
): Partial<Record<SlowStop, Push[]>> {
  const value = frontmatter["pushes"];
  if (!isRecord(value)) {
    throw new Error("pushes: should be a map from a stop to a list of pushes");
  }
  const pushes: Partial<Record<SlowStop, Push[]>> = {};
  for (const [name, list] of Object.entries(value)) {
    const stop = SLOW_STOPS.find((each) => each === name);
    if (stop === undefined) {
      throw new Error(
        `pushes: ${name} should be one of ${SLOW_STOPS.join(", ")}`,
      );
    }
    if (!Array.isArray(list)) {
      throw new Error(`pushes.${name}: should be a list`);
    }
    pushes[stop] = list.map((text: unknown) => {
      if (typeof text !== "string") {
        throw new Error(`pushes.${name}: ${String(text)} should be a push`);
      }
      return pushOf(text);
    });
  }
  return pushes;
}

/** The marks of the slide's pushes at each stop (`pushesOf`), for the slide
 *  whose frontmatter is `frontmatter`, with its view. Throws if a push's
 *  parts do not touch at its stop: the slide names a push that the picture
 *  does not show. */
export function pushMarks(
  watch: Watch,
  frontmatter: Record<string, unknown>,
): Partial<Record<SlowStop, PushMark[]>> {
  const { design, escapementTops: tops } = watch;
  const motion = new Motion(watch);
  const shown = slideProjection(watch, frontmatter);
  const top = tops.fork;
  const onSlide = (point: Point2): Point2 => shown(point, top);
  const pivot = worldOf(design, design.fork.pivot);
  const marks: Partial<Record<SlowStop, PushMark[]>> = {};
  for (const stop of SLOW_STOPS) {
    const pushes = pushesOf(frontmatter)[stop];
    if (pushes === undefined) continue;
    const time = stopTime(ESCAPEMENT, design.timing.period, stop);
    const parts = partsAt(design, motion, time);
    marks[stop] = pushes.map((push) => {
      const contact = parts[push.by]
        .flatMap((by) => parts[push.on].map((on) => contactOf(by, on)))
        .reduce((best, each) => (each.gap < best.gap ? each : best));
      check(
        contact.gap < TOUCH,
        `at the stop ${stop}, the ${push.by} is ${contact.gap.toFixed(3)} px from the ${push.on}: no push`,
      );
      const { at, way } = contact;
      const ahead: Point2 = [at[0] + way[0], at[1] + way[1]];
      const [x, y] = onSlide(at);
      const [aheadX, aheadY] = onSlide(ahead);
      const length = Math.hypot(aheadX - x, aheadY - y);
      let line: readonly [Point2, Point2] | null = null;
      if (stonePush(push)) {
        // the nearest point of the line to the pivot, `along` from `at`
        const along = (pivot[0] - at[0]) * way[0] + (pivot[1] - at[1]) * way[1];
        const sign = Math.sign(along) || 1;
        const end: Point2 = [
          at[0] + way[0] * (along + sign * LINE_PAST),
          at[1] + way[1] * (along + sign * LINE_PAST),
        ];
        const start: Point2 = [
          at[0] - way[0] * sign * LINE_BACK,
          at[1] - way[1] * sign * LINE_BACK,
        ];
        line = [onSlide(start), onSlide(end)];
      }
      return {
        push,
        at: [x, y],
        way: [(aheadX - x) / length, (aheadY - y) / length],
        line,
      };
    });
  }
  return marks;
}
