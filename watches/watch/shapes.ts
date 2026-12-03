// The watch's 2D outlines, ported from the Python art (watch_design.py,
// frozen in tasks/2026-09-29-webgl-watch/inputs/art/). Each is a Path, about
// its own origin, in slide px. Angles are screen angles in degrees: 0 is
// 3 o'clock, increasing clockwise, because y points down.

import type { Point2 } from "../webgl/mesh.ts";
import { mixPoint, radians } from "../webgl/math.ts";
import type { EscapeTooth } from "./design.ts";
import { Path, circlePath } from "./path.ts";

/** The point `distance` along the line from `from` to `to`. */
export function toward(
  from: Readonly<Point2>,
  to: Readonly<Point2>,
  distance: number,
): Point2 {
  const length = Math.hypot(to[0] - from[0], to[1] - from[1]);
  return mixPoint(from, to, length > 0 ? distance / length : 0);
}

/** Polar to xy, from `origin`. */
export function polar(
  radius: number,
  angleDegrees: number,
  origin: Point2 = [0, 0],
): Point2 {
  const theta = radians(angleDegrees);
  return [
    origin[0] + radius * Math.cos(theta),
    origin[1] + radius * Math.sin(theta),
  ];
}

/** A clock-face angle (0 = 12 o'clock, clockwise) as a screen angle. */
export function clock(clockAngle: number): number {
  return clockAngle - 90;
}

export function disc(radius: number): Path {
  return circlePath(0, 0, radius);
}

/** An annulus as two subpaths, for the even-odd rule. */
export function ring(outer: number, inner: number): Path {
  return circlePath(0, 0, outer).append(circlePath(0, 0, inner));
}

/** A D: a circle about `centre` cut by a straight flat, `flatOffset` from the
 *  centre, facing the screen angle `facing`. */
export function dShape(
  centre: Point2,
  radius: number,
  flatOffset: number,
  facing: number,
): Path {
  if (!(flatOffset >= 0 && flatOffset < radius)) {
    throw new Error("a D's flat must cut the circle on its own side");
  }
  const half = (Math.acos(flatOffset / radius) * 180) / Math.PI;
  const start = polar(radius, facing + half, centre);
  const end = polar(radius, facing - half, centre);
  // the long way round, clockwise, then the flat back to the start
  return new Path()
    .moveTo(...start)
    .arcTo(radius, true, true, ...end)
    .close();
}

/** A lever escape wheel that turns anticlockwise, with club teeth (`tooth`):
 *  each leans forward, the way the wheel turns, and ends in a club whose top
 *  rises from the locking corner, in front, to the heel, on the tip circle.
 *  Tooth 0's locking corner is at `phase` degrees. */
export function escapeOutline(
  teeth: number,
  rootRadius: number,
  tipRadius: number,
  phase: number,
  tooth: EscapeTooth,
): Path {
  const pitch = 360 / teeth;
  const corner = (index: number): number => phase - index * pitch;
  const behind = (index: number, pitches: number): number =>
    corner(index) + pitches * pitch;
  const [controlOut, controlBehind] = tooth.backControl;
  const [chinOut, chinBehind] = tooth.chin;
  const path = new Path().moveTo(...polar(rootRadius, behind(0, tooth.back)));
  for (let index = 0; index < teeth; index++) {
    // the back of the tooth curves up to the heel; the club's top falls to
    // the locking corner; the club's short front, the locking face, runs
    // down to its chin; the stem's front runs on down to the root
    path.quadTo(
      ...polar(rootRadius + controlOut, behind(index, controlBehind)),
      ...polar(tipRadius, behind(index, tooth.heel)),
    );
    path.lineTo(...polar(tipRadius - tooth.rise, corner(index)));
    path.lineTo(...polar(rootRadius + chinOut, behind(index, chinBehind)));
    path.lineTo(...polar(rootRadius, behind(index, tooth.foot)));
    path.arcTo(
      rootRadius,
      false,
      false,
      ...polar(rootRadius, behind(index + 1, tooth.back)),
    );
  }
  return path.close();
}

/** The gaps between straight spokes of constant width, one subpath each. */
export function openings(
  spokes: number,
  hubRadius: number,
  rimRadius: number,
  spokeWidth: number,
  phase = 0,
): Path {
  const halfWidth = spokeWidth / 2;
  const edge = (spokeAngle: number, side: number, radius: number): Point2 => {
    const along = Math.sqrt(radius * radius - halfWidth * halfWidth);
    const theta = radians(spokeAngle);
    return [
      along * Math.cos(theta) - side * halfWidth * Math.sin(theta),
      along * Math.sin(theta) + side * halfWidth * Math.cos(theta),
    ];
  };
  const path = new Path();
  for (let index = 0; index < spokes; index++) {
    const spoke = phase + (index * 360) / spokes;
    const nextSpoke = spoke + 360 / spokes;
    path.moveTo(...edge(spoke, 1, rimRadius));
    path.arcTo(rimRadius, false, true, ...edge(nextSpoke, -1, rimRadius));
    path.lineTo(...edge(nextSpoke, -1, hubRadius));
    path.arcTo(hubRadius, false, false, ...edge(spoke, 1, hubRadius));
    path.close();
  }
  return path;
}

/** A closed polygon of straight edges. */
export function polygon(points: Point2[]): Path {
  const [first, ...rest] = points;
  if (first === undefined) throw new Error("a polygon needs points");
  const path = new Path().moveTo(...first);
  for (const point of rest) path.lineTo(...point);
  return path.close();
}

export interface DaggerOptions {
  length: number;
  maxWidth: number;
  /** The widest point, as a fraction of the length. */
  widestAt: number;
  tail: number;
  tailWidth: number;
  /** The hand narrows to `tailWidth` this far from the arbor. */
  neck?: number;
}

/** The corners of a hand pointing at 12 from the origin, from its tip, once
 *  around: widest at `widestAt` of its length, with a short tail. */
export function daggerPoints(options: DaggerOptions): Point2[] {
  const { length, maxWidth, widestAt, tail, tailWidth, neck } = options;
  const side: Point2[] = [[maxWidth / 2, -length * widestAt]];
  if (neck !== undefined) side.push([tailWidth / 2, -neck]);
  side.push([tailWidth / 2, tail]);
  const mirrored = side
    .map(([across, along]): Point2 => [-across, along])
    .reverse();
  return [[0, -length], ...side, ...mirrored];
}

/** A hand pointing at 12 from the origin (`daggerPoints`). */
export function dagger(options: DaggerOptions): Path {
  return polygon(daggerPoints(options));
}

/** The same hand, `factor` times the size. */
export function scaledDagger(
  options: DaggerOptions,
  factor: number,
): DaggerOptions {
  const { length, maxWidth, widestAt, tail, tailWidth, neck } = options;
  return {
    length: length * factor,
    maxWidth: maxWidth * factor,
    widestAt,
    tail: tail * factor,
    tailWidth: tailWidth * factor,
    ...(neck === undefined ? {} : { neck: neck * factor }),
  };
}
