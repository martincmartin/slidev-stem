// A scene drawn face-on (tilt 0, turn 0) as one SVG file that animates by
// keyframes alone (SMIL): no script and no other file, so that it also moves
// where a page shows it as an image (`<img>`), such as a blog's featured image
// (../../docs/webgl.md, "When to use it"). The scene is the one that the
// renderer draws: this file reads the same meshes, matrices and inks.
//
// Face-on, every face is flat or edge-on, so the painter's order by height is
// the renderer's depth test, and a line goes after each face that does not
// hide it, as in the centre-line test (renderer.ts). A group's matrices must
// be turns about one point in the plane; a dynamic mesh must be lines alone.
// `sceneSvg` checks both, and throws.

import { at, check, checkFinite } from "./checked.ts";
import { degrees } from "./math.ts";
import { distanceToSegment } from "./polygon.ts";
import type { Point2 } from "./mesh.ts";
import {
  HIDDEN_LINE_TOLERANCE,
  HOLDOUT_TOLERANCE,
  planeOnSlide,
  slidePoint,
} from "./renderer.ts";
import type {
  CameraPose,
  Group,
  LineStyle,
  Mesh,
  MeshGeometry,
  Palette,
  Scene,
  SlideRect,
  Vec3,
  View,
} from "./scene.ts";

/** What the picture shows at a moment: as `Model.frame` gives it. */
export interface SvgFrame {
  /** The world matrix of each group of a shown mesh. */
  readonly groupMatrices: ReadonlyMap<Group, Float32Array>;
  /** The geometry of each shown dynamic mesh. */
  readonly geometries: ReadonlyMap<Mesh, MeshGeometry>;
}

/** A picture of `scene`: its shown meshes, through `view` at tilt 0 and
 *  turn 0, the part of the slide in `crop`, in `palette`'s colours, and its
 *  motion, which repeats every `period` seconds. */
export interface SvgPicture {
  readonly scene: Scene;
  readonly meshes: ReadonlySet<Mesh>;
  readonly view: View;
  readonly crop: SlideRect;
  readonly palette: Palette;
  /** s: the loop. A group may turn on by the same angle in every loop (a
   *  wheel); everything else is where it was a loop before. */
  readonly period: number;
  /** The frame at `seconds` from the picture's start, from 0 to two
   *  periods: the second period checks that the motion repeats. */
  readonly frameAt: (seconds: number) => SvgFrame;
}

/** How closely the file follows the scene, in slide px. */
export interface SvgSettings {
  /** The most that a static line or face may move when its points are
   *  thinned. */
  readonly thin: number;
  /** The most that a part may be from where the scene has it, between two
   *  keyframes, or in a dynamic line's curves. */
  readonly motion: number;
  /** Samples of a period, at which the scene's motion is read. */
  readonly samples: number;
  /** Decimals of each number in the file. */
  readonly digits: number;
}

export const SVG_SETTINGS: SvgSettings = Object.freeze({
  thin: 0.05,
  motion: 0.1,
  samples: 1200,
  digits: 2,
});

/** Samples of the second period, for the check that the motion repeats. */
const REPEAT_CHECKS = 24;
/** The samples of a dynamic line on which its number of curves is fitted:
 *  every this many. */
const FIT_EVERY = 10;
/** Slide px, and degrees: what counts as the same. */
const SAME = 1e-3;

// ---- the plane ---------------------------------------------------------

/** A 2D affine map: (x, y) to (xx x + xy y + x0, yx x + yy y + y0). */
interface Affine {
  readonly xx: number;
  readonly yx: number;
  readonly xy: number;
  readonly yy: number;
  readonly x0: number;
  readonly y0: number;
}

/** How a group sits on the slide during the loop: a fixed point, and an
 *  angle at each sample (degrees, continuous). */
interface GroupMotion {
  readonly translate: Point2;
  readonly angles: readonly number[];
  /** Degrees that one loop adds: 0 for a part that comes back. */
  readonly perLoop: number;
}

/** The slide map of world points at tilt 0: it does not depend on z. */
function slideMap(pose: CameraPose, slide: readonly [number, number]): Affine {
  const [xx, yx, xy, yy, x0, y0] = planeOnSlide(pose, slide, {
    origin: [0, 0, 0],
    u: [1, 0, 0],
    v: [0, 1, 0],
  });
  const low = slidePoint(pose, slide, [0, 0, 0]);
  const high = slidePoint(pose, slide, [0, 0, 1000]);
  check(
    Math.hypot(low[0] - high[0], low[1] - high[1]) < SAME,
    "the view is not face-on: a point's place depends on its height",
  );
  return { xx, yx, xy, yy, x0, y0 };
}

/** `matrix` (4 x 4, column-major) on the slide: its plane part, after
 *  `slide`. Throws unless it keeps heights, and x and y do not depend on z. */
function onSlide(matrix: Float32Array, slide: Affine, what: string): Affine {
  check(matrix.length === 16, `${what}: not a 4 x 4 matrix`);
  const value = (index: number): number => at(matrix, index);
  check(
    value(2) === 0 &&
      value(6) === 0 &&
      value(8) === 0 &&
      value(9) === 0 &&
      value(10) === 1 &&
      value(14) === 0,
    `${what}: the matrix does not keep the plane and the heights`,
  );
  const [mxx, myx, mxy, myy, mx0, my0] = [
    value(0),
    value(1),
    value(4),
    value(5),
    value(12),
    value(13),
  ];
  return {
    xx: slide.xx * mxx + slide.xy * myx,
    yx: slide.yx * mxx + slide.yy * myx,
    xy: slide.xx * mxy + slide.xy * myy,
    yy: slide.yx * mxy + slide.yy * myy,
    x0: slide.xx * mx0 + slide.xy * my0 + slide.x0,
    y0: slide.yx * mx0 + slide.yy * my0 + slide.y0,
  };
}

/** The angle (degrees) of a map that is a turn and a scale, which `scale`
 *  must match. Throws for a shear, a mirror or another scale. */
function turnOf(map: Affine, scale: number, what: string): number {
  const size = Math.hypot(map.xx, map.yx);
  check(
    Math.abs(map.xx - map.yy) < SAME * size &&
      Math.abs(map.yx + map.xy) < SAME * size &&
      Math.abs(size - scale) < SAME * scale,
    `${what}: not a turn on the slide at scale ${String(scale)}`,
  );
  return degrees(Math.atan2(map.yx, map.xx));
}

/** The angle `angle` moved by whole turns to within half a turn of `near`. */
function continuing(angle: number, near: number): number {
  return angle + 360 * Math.round((near - angle) / 360);
}

/** Each group's place and angles on the slide, from the frames. */
function groupMotions(
  groups: ReadonlySet<Group | null>,
  frames: readonly SvgFrame[],
  repeats: readonly [SvgFrame, SvgFrame][],
  slide: Affine,
): Map<Group | null, GroupMotion> {
  const scale = Math.hypot(slide.xx, slide.yx);
  const motions = new Map<Group | null, GroupMotion>();
  const mapOf = (frame: SvgFrame, group: Group | null): Affine => {
    if (group === null) return slide;
    const matrix = frame.groupMatrices.get(group);
    check(matrix !== undefined, `no matrix for the group ${group.name}`);
    return onSlide(matrix, slide, `the group ${group.name}`);
  };
  for (const group of groups) {
    const what = `the group ${group?.name ?? "(none)"}`;
    const first = mapOf(at(frames, 0), group);
    const angles: number[] = [];
    for (const frame of frames) {
      const map = mapOf(frame, group);
      check(
        Math.hypot(map.x0 - first.x0, map.y0 - first.y0) < SAME,
        `${what}: does not turn about one point`,
      );
      const angle = turnOf(map, scale, what);
      angles.push(
        angles.length === 0
          ? angle
          : continuing(angle, at(angles, angles.length - 1)),
      );
    }
    const perLoop = at(angles, angles.length - 1) - at(angles, 0);
    for (const [start, later] of repeats) {
      const before = turnOf(mapOf(start, group), scale, what);
      const after = turnOf(mapOf(later, group), scale, what);
      const added = continuing(after - before, perLoop);
      check(
        Math.abs(added - perLoop) < SAME,
        `${what}: its motion does not repeat each period`,
      );
    }
    motions.set(group, { translate: [first.x0, first.y0], angles, perLoop });
  }
  return motions;
}

// ---- thinning and keyframes --------------------------------------------

/** The indices to keep of `count` samples so that a straight blend between
 *  two kept ones is within `tolerance` of each sample between them:
 *  Douglas–Peucker. `error(index, from, to)` is sample `index`'s distance
 *  from the blend of samples `from` and `to`. The first and last are kept. */
export function keptSamples(
  count: number,
  error: (index: number, from: number, to: number) => number,
  tolerance: number,
): number[] {
  check(count >= 2, "fewer than two samples");
  const keep = new Set<number>([0, count - 1]);
  const spans: [number, number][] = [[0, count - 1]];
  for (let span = spans.pop(); span; span = spans.pop()) {
    const [from, to] = span;
    let worst = -1;
    let worstError = tolerance;
    for (let index = from + 1; index < to; index++) {
      const each = error(index, from, to);
      if (each > worstError) {
        worst = index;
        worstError = each;
      }
    }
    if (worst >= 0) {
      keep.add(worst);
      spans.push([from, worst], [worst, to]);
    }
  }
  return [...keep].sort((first, second) => first - second);
}

/** `points` with the points dropped that a line between their neighbours
 *  passes within `tolerance` of. A closed line keeps its first point. */
function thinned(points: readonly Point2[], tolerance: number): Point2[] {
  if (points.length < 3) return [...points];
  return keptSamples(
    points.length,
    (index, from, to) =>
      distanceToSegment(at(points, index), at(points, from), at(points, to)),
    tolerance,
  ).map((index) => at(points, index));
}

// ---- the parts of the picture ---------------------------------------------

/** A fill: closed outlines (even-odd) at a height. */
interface Face {
  readonly kind: "face";
  readonly mesh: Mesh;
  readonly height: number;
  readonly holdout: boolean;
  /** The outline from above of a solid with sloped faces (a cylinder on its
   *  side), at its top's height: its own lines, on its sides, show over it. */
  readonly sloped: boolean;
  readonly outlines: readonly (readonly Point2[])[];
}

/** A line at a height (its highest point), and its points on the slide in
 *  its group's frame, at each keyframe if it moves. */
interface Stroke {
  readonly kind: "stroke";
  readonly mesh: Mesh;
  readonly height: number;
  readonly style: LineStyle;
  readonly closed: boolean;
  readonly shape: StrokeShape;
}

type StrokeShape =
  | { readonly kind: "still"; readonly points: readonly Point2[] }
  | {
      readonly kind: "curves";
      /** For each keyframe: the start, then three points a curve. */
      readonly frames: readonly (readonly Point2[])[];
      /** The keyframes' times, 0 to 1. */
      readonly times: readonly number[];
    };

type Part = Face | Stroke;

/** A point of a mesh, in its group's frame on the slide: scaled. */
function planPoint(x: number, y: number, scale: number): Point2 {
  return [x * scale, y * scale];
}

/** The key of a point, for finding the edges that two triangles share. */
function pointKey(x: number, y: number): string {
  return `${String(x)},${String(y)}`;
}

/** The closed outlines that the edges which only one of `triangles` has
 *  make: the outline of their union, if they do not overlap. */
function outlinesOf(
  triangles: readonly (readonly Point2[])[],
  what: string,
): Point2[][] {
  const counts = new Map<string, { from: Point2; to: Point2; count: number }>();
  for (const triangle of triangles) {
    for (let index = 0; index < 3; index++) {
      const from = at(triangle, index);
      const to = at(triangle, (index + 1) % 3);
      const [one, other] = [pointKey(...from), pointKey(...to)];
      const key = one < other ? `${one};${other}` : `${other};${one}`;
      const found = counts.get(key);
      if (found) found.count += 1;
      else counts.set(key, { from, to, count: 1 });
    }
  }
  const next = new Map<string, Point2[]>();
  let edges = 0;
  for (const { from, to, count } of counts.values()) {
    if (count !== 1) continue;
    edges += 1;
    for (const [one, other] of [
      [from, to],
      [to, from],
    ] as const) {
      const key = pointKey(...one);
      next.set(key, [...(next.get(key) ?? []), other]);
    }
  }
  for (const [key, ends] of next) {
    check(ends.length % 2 === 0, `${what}: the outline is open at ${key}`);
  }
  const used = new Set<string>();
  const edgeKey = (from: Point2, to: Point2): string =>
    `${pointKey(...from)};${pointKey(...to)}`;
  const outlines: Point2[][] = [];
  for (const [start, ends] of next) {
    const first = parsePoint(start);
    for (const end of ends) {
      if (used.has(edgeKey(first, end))) continue;
      const outline: Point2[] = [first];
      let from = first;
      let to = end;
      while (!used.has(edgeKey(from, to))) {
        used.add(edgeKey(from, to));
        used.add(edgeKey(to, from));
        if (pointKey(...to) === start) break;
        outline.push(to);
        const choices = next.get(pointKey(...to)) ?? [];
        const onward = choices.find((each) => !used.has(edgeKey(to, each)));
        check(onward !== undefined, `${what}: an outline stops`);
        from = to;
        to = onward;
      }
      outlines.push(outline);
    }
  }
  check(
    outlines.reduce((sum, outline) => sum + outline.length, 0) === edges,
    `${what}: the outlines do not use each edge once`,
  );
  return outlines;
}

/** The point that `pointKey` wrote. */
function parsePoint(key: string): Point2 {
  const [x, y] = key.split(",").map(Number);
  check(x !== undefined && y !== undefined, `not a point: ${key}`);
  return [x, y];
}

/** The convex hull of `points`, counterclockwise: Andrew's monotone chain. */
function hull(points: readonly Point2[]): Point2[] {
  const sorted = [...points].sort(
    (first, second) => first[0] - second[0] || first[1] - second[1],
  );
  const turn = (a: Point2, b: Point2, c: Point2): number =>
    (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  const half = (from: readonly Point2[]): Point2[] => {
    const chain: Point2[] = [];
    for (const point of from) {
      while (
        chain.length >= 2 &&
        turn(at(chain, chain.length - 2), at(chain, chain.length - 1), point) <=
          0
      ) {
        chain.pop();
      }
      chain.push(point);
    }
    chain.pop();
    return chain;
  };
  return [...half(sorted), ...half([...sorted].reverse())];
}

/** The area inside a closed outline. */
function area(outline: readonly Point2[]): number {
  let sum = 0;
  for (let index = 0; index < outline.length; index++) {
    const [x1, y1] = at(outline, index);
    const [x2, y2] = at(outline, (index + 1) % outline.length);
    sum += x1 * y2 - x2 * y1;
  }
  return Math.abs(sum) / 2;
}

/** The faces of a mesh that show face-on: the top of each flat level whose
 *  outline differs from a higher level's, or, for a mesh with sloped faces
 *  (a cylinder on its side), its outline from above, which must be convex. */
function facesOf(mesh: Mesh, scale: number): Face[] {
  const values = mesh.triangles;
  const levels = new Map<number, Point2[][]>();
  const all: Point2[][] = [];
  let sloped = false;
  let height = -Infinity;
  for (let index = 0; index < values.length; index += 9) {
    const triangle: Point2[] = [];
    const heights: number[] = [];
    for (let corner = 0; corner < 3; corner++) {
      const base = index + corner * 3;
      triangle.push(planPoint(at(values, base), at(values, base + 1), scale));
      heights.push(at(values, base + 2));
    }
    height = Math.max(height, ...heights);
    if (area(triangle) < 1e-9) continue;
    all.push(triangle);
    const [z0, z1, z2] = heights;
    if (z0 === z1 && z1 === z2 && z0 !== undefined) {
      levels.set(z0, [...(levels.get(z0) ?? []), triangle]);
    } else {
      sloped = true;
    }
  }
  if (all.length === 0) return [];
  const holdout = mesh.holdout;
  if (sloped) {
    const outline = hull(all.flat());
    const covered = all.reduce((sum, triangle) => sum + area(triangle), 0);
    check(
      Math.abs(covered - 2 * area(outline)) < 1e-3 * covered,
      `${mesh.name}: its sloped faces are not a convex solid from above`,
    );
    return [
      {
        kind: "face",
        mesh,
        height,
        holdout,
        sloped: true,
        outlines: [outline],
      },
    ];
  }
  const faces: Face[] = [];
  const seen = new Set<string>();
  for (const [level, triangles] of [...levels].sort(
    ([first], [second]) => second - first,
  )) {
    const outlines = outlinesOf(triangles, `${mesh.name} at ${String(level)}`);
    const key = outlines
      .map((outline) =>
        outline
          .map((point) => pointKey(...point))
          .sort()
          .join(" "),
      )
      .sort()
      .join("|");
    if (seen.has(key)) continue;
    seen.add(key);
    faces.push({
      kind: "face",
      mesh,
      height: level,
      holdout,
      sloped: false,
      outlines,
    });
  }
  return faces;
}

/** A line's points in plan, and its height: its highest point. */
interface PlanLine {
  readonly points: Point2[];
  readonly height: number;
  readonly style: LineStyle;
  readonly closed: boolean;
}

/** The lines of `geometry` that show face-on, each once: an edge seen end-on
 *  (a vertical one) is a point, which the line it ends already covers; of
 *  two lines over each other (a face's top and bottom outline), the higher
 *  shows. A silhouette edge shows where the faces on its two sides face
 *  opposite ways along z, as the renderer has it. */
function linesOf(geometry: MeshGeometry, scale: number): PlanLine[] {
  const planLine = (
    points: readonly Vec3[],
    style: LineStyle,
    closed: boolean,
  ): PlanLine | null => {
    const plan = points.map(([x, y]) => planPoint(x, y, scale));
    const first = at(plan, 0);
    const length = plan.some(
      ([x, y]) => Math.hypot(x - first[0], y - first[1]) > 1e-6,
    );
    if (!length) return null;
    return {
      points: plan,
      height: Math.max(...points.map(([, , z]) => z)),
      style,
      closed,
    };
  };
  const found: PlanLine[] = [];
  for (const line of geometry.lines) {
    const each = planLine(line.points, line.style, line.closed);
    if (each) found.push(each);
  }
  for (const edge of geometry.silhouetteEdges) {
    if (Math.sign(edge.normalBefore[2]) === Math.sign(edge.normalAfter[2])) {
      continue;
    }
    const each = planLine([edge.start, edge.end], edge.style, false);
    if (each) found.push(each);
  }
  const byPlace = new Map<string, PlanLine>();
  for (const line of found) {
    const keyOf = (points: readonly Point2[]): string =>
      points.map(([x, y]) => `${x.toFixed(4)},${y.toFixed(4)}`).join(" ");
    const style = `${line.style.ink.name}/${String(line.style.opacity)}/${String(line.style.width)}`;
    const forward = `${style} ${keyOf(line.points)}`;
    const backward = `${style} ${keyOf([...line.points].reverse())}`;
    const other = byPlace.get(forward) ?? byPlace.get(backward);
    if (other && other.height >= line.height) continue;
    byPlace.delete(backward);
    byPlace.set(forward, line);
  }
  return [...byPlace.values()];
}

/** Cubic curves through `points` (an open line), `count` of them, each
 *  between points evenly far apart along the list, with their directions
 *  from the neighbours: the start, then three points a curve. */
function curvesThrough(points: readonly Point2[], count: number): Point2[] {
  const last = points.length - 1;
  // the direction at a point, a step of the list long: a central
  // difference, and at an end a one-sided one of the same (second) order, or
  // the end's curve would leave the line by half a step's turn
  const direction = (index: number): Point2 => {
    const point = (offset: number): Point2 => at(points, index + offset);
    const mix = (weights: readonly [number, number][]): Point2 => [
      weights.reduce(
        (sum, [offset, weight]) => sum + weight * point(offset)[0],
        0,
      ),
      weights.reduce(
        (sum, [offset, weight]) => sum + weight * point(offset)[1],
        0,
      ),
    ];
    if (index === 0)
      return mix([
        [0, -1.5],
        [1, 2],
        [2, -0.5],
      ]);
    if (index === last)
      return mix([
        [0, 1.5],
        [-1, -2],
        [-2, 0.5],
      ]);
    return mix([
      [1, 0.5],
      [-1, -0.5],
    ]);
  };
  const knots = Array.from({ length: count + 1 }, (_, index) =>
    Math.round((index * last) / count),
  );
  const result: Point2[] = [at(points, 0)];
  for (let index = 0; index < count; index++) {
    const from = at(knots, index);
    const to = at(knots, index + 1);
    const length = (to - from) / 3;
    const [start, end] = [at(points, from), at(points, to)];
    const [out, back] = [direction(from), direction(to)];
    result.push(
      [start[0] + out[0] * length, start[1] + out[1] * length],
      [end[0] - back[0] * length, end[1] - back[1] * length],
      end,
    );
  }
  return result;
}

/** Points along each curve, to measure how far a line is from it. */
const CURVE_STEPS = 32;

/** The farthest that any of `points` is from `curves` (from
 *  `curvesThrough`, of `count` curves): each point against the nearest
 *  place on the curve that its part of the list became. */
function curvesError(
  points: readonly Point2[],
  curves: readonly Point2[],
  count: number,
): number {
  const last = points.length - 1;
  let worst = 0;
  for (let curve = 0; curve < count; curve++) {
    const [p0, p1, p2, p3] = [0, 1, 2, 3].map((each) =>
      at(curves, curve * 3 + each),
    );
    check(
      p0 !== undefined &&
        p1 !== undefined &&
        p2 !== undefined &&
        p3 !== undefined,
      "a curve has four points",
    );
    const along = Array.from({ length: CURVE_STEPS + 1 }, (_, step): Point2 => {
      const u = step / CURVE_STEPS;
      const v = 1 - u;
      const [w0, w1, w2, w3] = [
        v * v * v,
        3 * v * v * u,
        3 * v * u * u,
        u * u * u,
      ];
      return [
        w0 * p0[0] + w1 * p1[0] + w2 * p2[0] + w3 * p3[0],
        w0 * p0[1] + w1 * p1[1] + w2 * p2[1] + w3 * p3[1],
      ];
    });
    const from = Math.round((curve * last) / count);
    const to = Math.round(((curve + 1) * last) / count);
    for (let index = from; index <= to; index++) {
      const point = at(points, index);
      let nearest = Infinity;
      for (let step = 0; step < CURVE_STEPS; step++) {
        nearest = Math.min(
          nearest,
          distanceToSegment(point, at(along, step), at(along, step + 1)),
        );
      }
      worst = Math.max(worst, nearest);
    }
  }
  return worst;
}

/** The fewest curves that follow each of `shapes` (open lines of one
 *  length) to within `tolerance`. */
function curveCount(
  shapes: readonly (readonly Point2[])[],
  tolerance: number,
): number {
  const fits = (count: number): boolean =>
    shapes.every(
      (points) =>
        curvesError(points, curvesThrough(points, count), count) <= tolerance,
    );
  const most = at(shapes, 0).length - 1;
  let high = 1;
  while (high < most && !fits(high)) high = Math.min(most, high * 2);
  check(fits(high), "no number of curves follows the line");
  let low = Math.floor(high / 2);
  // the fewest that fits, between low (too few, or 0) and high (enough)
  while (high - low > 1) {
    const middle = Math.floor((low + high) / 2);
    if (fits(middle)) high = middle;
    else low = middle;
  }
  return high;
}

/** The parts of the meshes that show face-on, in their groups' frames. */
function partsOf(
  picture: SvgPicture,
  frames: readonly SvgFrame[],
  repeat: readonly [SvgFrame, SvgFrame],
  scale: number,
  settings: SvgSettings,
): Part[] {
  const parts: Part[] = [];
  for (const mesh of picture.scene.meshes) {
    if (!picture.meshes.has(mesh)) continue;
    if (!mesh.dynamic) {
      // a mesh with no fill is lines only, unless it is a holdout
      if (mesh.fill || mesh.holdout) parts.push(...facesOf(mesh, scale));
      for (const line of linesOf(mesh, scale)) {
        parts.push({
          kind: "stroke",
          mesh,
          height: line.height,
          style: line.style,
          closed: line.closed,
          shape: { kind: "still", points: thinned(line.points, settings.thin) },
        });
      }
      continue;
    }
    parts.push(...dynamicStrokes(mesh, frames, repeat, scale, settings));
  }
  return parts;
}

/** A dynamic mesh's lines, as curves at keyframes. It must have no face
 *  that shows face-on, and the same lines, each of the same number of
 *  points, at every sample (a spring). */
function dynamicStrokes(
  mesh: Mesh,
  frames: readonly SvgFrame[],
  repeat: readonly [SvgFrame, SvgFrame],
  scale: number,
  settings: SvgSettings,
): Stroke[] {
  const geometryAt = (frame: SvgFrame): MeshGeometry => {
    const geometry = frame.geometries.get(mesh);
    check(geometry !== undefined, `no geometry for ${mesh.name}`);
    return geometry;
  };
  const first = geometryAt(at(frames, 0));
  check(
    facesOf({ ...mesh, ...first }, scale).length === 0,
    `${mesh.name}: a dynamic mesh with faces that show face-on`,
  );
  const samples = frames.map((frame) => linesOf(geometryAt(frame), scale));
  const lines = at(samples, 0);
  for (const sample of samples) {
    check(
      sample.length === lines.length &&
        sample.every(
          (line, index) =>
            line.points.length === at(lines, index).points.length,
        ),
      `${mesh.name}: its lines change in number or length`,
    );
  }
  const later = linesOf(geometryAt(repeat[1]), scale);
  const start = linesOf(geometryAt(repeat[0]), scale);
  later.forEach((line, index) => {
    line.points.forEach(([x, y], point) => {
      const [x0, y0] = at(at(start, index).points, point);
      check(
        Math.hypot(x - x0, y - y0) < settings.motion,
        `${mesh.name}: its motion does not repeat each period`,
      );
    });
  });
  const unchanged = samples.every((sample) =>
    sample.every((line, index) =>
      line.points.every(([x, y], point) => {
        const [x0, y0] = at(at(lines, index).points, point);
        return x === x0 && y === y0;
      }),
    ),
  );
  if (unchanged) {
    return lines.map((line) => ({
      kind: "stroke",
      mesh,
      height: line.height,
      style: line.style,
      closed: line.closed,
      shape: { kind: "still", points: thinned(line.points, settings.thin) },
    }));
  }
  return lines.map((line, index) => {
    check(!line.closed, `${mesh.name}: a closed dynamic line`);
    const shapes = samples.map((sample) => at(sample, index).points);
    // half the tolerance for the curves, half for the keyframes' blend
    const count = curveCount(
      shapes.filter(
        (_, sample) => sample % FIT_EVERY === 0 || sample === shapes.length - 1,
      ),
      settings.motion / 2,
    );
    const curves = shapes.map((points) => curvesThrough(points, count));
    const kept = keptSamples(
      curves.length,
      (sample, from, to) => {
        const share = (sample - from) / (to - from);
        const [one, other, now] = [
          at(curves, from),
          at(curves, to),
          at(curves, sample),
        ];
        let worst = 0;
        now.forEach(([x, y], point) => {
          const [x1, y1] = at(one, point);
          const [x2, y2] = at(other, point);
          worst = Math.max(
            worst,
            Math.hypot(x1 + (x2 - x1) * share - x, y1 + (y2 - y1) * share - y),
          );
        });
        return worst;
      },
      settings.motion / 2,
    );
    return {
      kind: "stroke",
      mesh,
      height: line.height,
      style: line.style,
      closed: false,
      shape: {
        kind: "curves",
        frames: kept.map((sample) => at(curves, sample)),
        times: kept.map((sample) => sample / (curves.length - 1)),
      },
    };
  });
}

/** The parts in the order to draw them: the faces from low to high, and
 *  each line after the last face that does not hide it (a face hides a line
 *  only if it is more than the renderer's tolerance in front of it; a sloped
 *  face never hides its own mesh's lines, which lie on it), lines in one
 *  place in `lineOrder`, then in the scene's order. */
function drawingOrder(
  parts: readonly Part[],
  scene: Scene,
  depth: number,
): Part[] {
  const index = new Map(scene.meshes.map((mesh, place) => [mesh, place]));
  const sceneIndex = (part: Part): number => index.get(part.mesh) ?? 0;
  const faces = parts
    .filter((part): part is Face => part.kind === "face")
    .sort(
      (first, second) =>
        first.height - second.height || sceneIndex(first) - sceneIndex(second),
    );
  const slots: Stroke[][] = faces.map(() => []);
  const before: Stroke[] = [];
  for (const part of parts) {
    if (part.kind !== "stroke") continue;
    let slot = -1;
    faces.forEach((face, place) => {
      const tolerance = face.holdout
        ? HOLDOUT_TOLERANCE
        : HIDDEN_LINE_TOLERANCE;
      const own = face.sloped && face.mesh === part.mesh;
      if (own || (face.height - part.height) * depth <= tolerance) slot = place;
    });
    (slot < 0 ? before : at(slots, slot)).push(part);
  }
  const ordered = (strokes: Stroke[]): Stroke[] =>
    strokes.sort(
      (first, second) =>
        first.mesh.lineOrder - second.mesh.lineOrder ||
        sceneIndex(first) - sceneIndex(second),
    );
  return [
    ...ordered(before),
    ...faces.flatMap((face, place) => [face, ...ordered(at(slots, place))]),
  ];
}

// ---- writing -------------------------------------------------------------

/** Numbers as the file writes them: `digits` decimals at most, no trailing
 *  zeros. */
class Numbers {
  private readonly unit: number;
  private readonly digits: number;

  constructor(digits: number) {
    this.digits = digits;
    this.unit = 10 ** digits;
  }

  /** `value` in whole units of the last decimal. */
  units(value: number): number {
    return Math.round(value * this.unit);
  }

  /** A number of units, written. */
  ofUnits(units: number): string {
    const text = (units / this.unit).toFixed(this.digits);
    const trimmed = text.includes(".")
      ? text.replace(/0+$/, "").replace(/\.$/, "")
      : text;
    return trimmed === "-0" ? "0" : trimmed;
  }

  write(value: number): string {
    return this.ofUnits(this.units(value));
  }

  /** A path through `points`: a move, then lines, each from the last point
   *  rounded, so that no error adds up. */
  path(points: readonly Point2[], closed: boolean): string {
    const units = points.map(([x, y]): [number, number] => [
      this.units(x),
      this.units(y),
    ]);
    const [startX, startY] = at(units, 0);
    const steps = units.slice(1).map(([x, y], index) => {
      const [lastX, lastY] = at(units, index);
      return this.pair(x - lastX, y - lastY);
    });
    const text =
      `M${this.pair(startX, startY)}` +
      (steps.length > 0 ? `l${steps.join(" ")}` : "");
    return closed ? `${text}z` : text;
  }

  /** Curves from `curvesThrough`, relative, so that two keyframes have the
   *  same commands. */
  curves(points: readonly Point2[]): string {
    const units = points.map(([x, y]): [number, number] => [
      this.units(x),
      this.units(y),
    ]);
    const [startX, startY] = at(units, 0);
    let text = `M${this.pair(startX, startY)}c`;
    let [lastX, lastY] = [startX, startY];
    for (let index = 1; index < units.length; index += 3) {
      const three = [0, 1, 2].map((each) => at(units, index + each));
      text += `${index === 1 ? "" : " "}${three
        .map(([x, y]) => this.pair(x - lastX, y - lastY))
        .join(" ")}`;
      [lastX, lastY] = at(three, 2);
    }
    return text;
  }

  private pair(x: number, y: number): string {
    return `${this.ofUnits(x)} ${this.ofUnits(y)}`;
  }
}

/** The file's classes: one for each fill colour and each line style. */
class Classes {
  private readonly rules = new Map<string, { name: string; rule: string }>();

  name(rule: string): string {
    const found = this.rules.get(rule);
    if (found) return found.name;
    const name = `c${String(this.rules.size)}`;
    this.rules.set(rule, { name, rule });
    return name;
  }

  style(): string {
    return [...this.rules.values()]
      .map(({ name, rule }) => `.${name}{${rule}}`)
      .join("");
  }
}

/** A colour at `opacity` over the paper, as the renderer makes a fill: an
 *  sRGB mix of 8-bit channels. */
function overPaper(colour: string, paper: string, opacity: number): string {
  const channels = (hex: string): number[] =>
    [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16));
  const [over, under] = [channels(colour), channels(paper)];
  return `#${over
    .map((channel, index) =>
      Math.round(channel * opacity + at(under, index) * (1 - opacity))
        .toString(16)
        .padStart(2, "0"),
    )
    .join("")}`;
}

/** The `transform` of a group at the loop's start, and its keyframes as a
 *  SMIL turn added to it, or `""` for a part that does not turn. */
function groupMarkup(
  motion: GroupMotion,
  reach: number,
  period: number,
  numbers: Numbers,
  settings: SvgSettings,
): { transform: string; animation: string } {
  const [x, y] = motion.translate;
  const start = at(motion.angles, 0);
  const moves = [
    numbers.write(x) === "0" && numbers.write(y) === "0"
      ? ""
      : `translate(${numbers.write(x)} ${numbers.write(y)})`,
    numbers.write(start) === "0" ? "" : `rotate(${numbers.write(start)})`,
  ].filter((each) => each !== "");
  const transform = moves.join(" ");
  const still = motion.angles.every((angle) => Math.abs(angle - start) < 1e-9);
  if (still || reach === 0) return { transform, animation: "" };
  // degrees that move the part's farthest point by the tolerance
  const tolerance = degrees(settings.motion / reach);
  const angles = motion.angles;
  const last = angles.length - 1;
  const kept = keptSamples(
    angles.length,
    (index, from, to) => {
      const share = (index - from) / (to - from);
      const blend =
        at(angles, from) + (at(angles, to) - at(angles, from)) * share;
      return Math.abs(blend - at(angles, index));
    },
    tolerance,
  );
  const values = kept.map((index) => numbers.write(at(angles, index) - start));
  const times = kept.map((index) =>
    (index / last).toFixed(5).replace(/0+$/, "").replace(/\.$/, ""),
  );
  const accumulate = motion.perLoop === 0 ? "" : ' accumulate="sum"';
  return {
    transform,
    animation:
      `<animateTransform attributeName="transform" type="rotate" additive="sum"` +
      `${accumulate} values="${values.join(";")}" keyTimes="${times.join(";")}"` +
      ` dur="${String(period)}s" repeatCount="indefinite"/>`,
  };
}

/** The scene as an SVG file (see the top of this file). */
export function sceneSvg(
  picture: SvgPicture,
  settings: SvgSettings = SVG_SETTINGS,
): string {
  const { scene, view, crop, palette, period } = picture;
  checkFinite([period, settings.samples], "the period and samples");
  check(period > 0 && Number.isInteger(settings.samples), "a bad period");
  const pose: CameraPose = { view, tilt: 0, turn: 0 };
  const slide = slideMap(pose, scene.slide);
  const scale = Math.hypot(slide.xx, slide.yx);
  const frames = Array.from({ length: settings.samples + 1 }, (_, index) =>
    picture.frameAt((index * period) / settings.samples),
  );
  const repeats = Array.from(
    { length: REPEAT_CHECKS },
    (_, index): [SvgFrame, SvgFrame] => {
      const seconds = (index * period) / REPEAT_CHECKS + period / 7;
      return [picture.frameAt(seconds), picture.frameAt(seconds + period)];
    },
  );
  const shown = scene.meshes.filter((mesh) => picture.meshes.has(mesh));
  const groups = new Set(shown.map((mesh) => mesh.group));
  const motions = groupMotions(groups, frames, repeats, slide);
  const parts = drawingOrder(
    partsOf(picture, frames, at(repeats, 0), scale, settings),
    scene,
    view.scale,
  );
  const numbers = new Numbers(settings.digits);
  const classes = new Classes();
  // how far each group's drawing reaches from its point
  const reaches = new Map<Group | null, number>();
  for (const part of parts) {
    const points =
      part.kind === "face"
        ? part.outlines.flat()
        : part.shape.kind === "still"
          ? part.shape.points
          : part.shape.frames.flat();
    const reach = Math.max(0, ...points.map(([x, y]) => Math.hypot(x, y)));
    reaches.set(
      part.mesh.group,
      Math.max(reaches.get(part.mesh.group) ?? 0, reach),
    );
  }
  const markups = new Map(
    [...motions].map(([group, motion]) => [
      group,
      groupMarkup(motion, reaches.get(group) ?? 0, period, numbers, settings),
    ]),
  );
  const paper = palette.paper;
  const elementOf = (part: Part): string => {
    if (part.kind === "face") {
      const colour = part.holdout
        ? paper
        : part.mesh.fill
          ? overPaper(
              palette[part.mesh.fill.ink.name],
              paper,
              part.mesh.fill.opacity,
            )
          : null;
      check(colour !== null, `${part.mesh.name}: a face with no fill`);
      const path = part.outlines
        .map((outline) =>
          numbers.path(
            thinned([...outline, at(outline, 0)], settings.thin).slice(0, -1),
            true,
          ),
        )
        .join("");
      return `<path class="${classes.name(`fill:${colour}`)}" d="${path}"/>`;
    }
    const { style } = part;
    const rule =
      `fill:none;stroke:${palette[style.ink.name]};stroke-width:${numbers.write(style.width)}` +
      (style.opacity === 1 ? "" : `;stroke-opacity:${String(style.opacity)}`);
    const name = classes.name(rule);
    if (part.shape.kind === "still") {
      return `<path class="${name}" d="${numbers.path(part.shape.points, part.closed)}"/>`;
    }
    const values = part.shape.frames.map((each) => numbers.curves(each));
    const times = part.shape.times.map((time) =>
      time.toFixed(5).replace(/0+$/, "").replace(/\.$/, ""),
    );
    return (
      `<path class="${name}" d="${at(values, 0)}"><animate attributeName="d"` +
      ` values="${values.join(";")}" keyTimes="${times.join(";")}"` +
      ` dur="${String(period)}s" repeatCount="indefinite"/></path>`
    );
  };
  // consecutive parts of one group share an element
  let body = "";
  let open: Group | null | undefined;
  for (const part of parts) {
    const group = part.mesh.group;
    if (group !== open) {
      if (open !== undefined) body += "</g>";
      const markup = markups.get(group);
      check(markup !== undefined, "a part's group has no motion");
      body +=
        `<g${markup.transform === "" ? "" : ` transform="${markup.transform}"`}>` +
        markup.animation;
      open = group;
    }
    body += elementOf(part);
  }
  if (open !== undefined) body += "</g>";
  const box = [crop.left, crop.top, crop.width, crop.height].map((value) =>
    numbers.write(value),
  );
  const [, , width, height] = box;
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box.join(" ")}"` +
    ` width="${String(width)}" height="${String(height)}">` +
    `<style>path{fill-rule:evenodd;stroke-linecap:round;stroke-linejoin:round}` +
    `${classes.style()}</style>` +
    `<rect x="${String(box[0])}" y="${String(box[1])}" width="${String(width)}"` +
    ` height="${String(height)}" fill="${paper}"/>` +
    `${body}</svg>\n`
  );
}
