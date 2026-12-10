// Points and closed polygons in the plane: turns, edges, areas, what is
// inside a polygon, how far a point is from it, and which points of a line
// or of samples a straight blend can drop (Douglas–Peucker). The meshes (mesh.ts), the watch's
// teeth, callouts and drawing (watch/) and the escapement's solver
// (art/escapement-motion.ts) share these.

import { at, check } from "./checked.ts";
import { clamp, radians } from "./math.ts";
import type { Point2 } from "./mesh.ts";

/** The edges of a closed polygon, each as its two ends. */
export function edgesOf(polygon: readonly Point2[]): [Point2, Point2][] {
  return polygon.map((start, index) => [
    start,
    at(polygon, (index + 1) % polygon.length),
  ]);
}

/** Is `point` inside the closed polygon (even-odd)? An index loop, with no
 *  array of edges: the solver asks this some 100,000 times. */
export function contains(polygon: readonly Point2[], [x, y]: Point2): boolean {
  let inside = false;
  for (
    let index = 0, previous = polygon.length - 1;
    index < polygon.length;
    previous = index++
  ) {
    const [x0, y0] = at(polygon, previous);
    const [x1, y1] = at(polygon, index);
    if (y0 > y !== y1 > y && x < x0 + ((y - y0) * (x1 - x0)) / (y1 - y0)) {
      inside = !inside;
    }
  }
  return inside;
}

/** The distance from `point` to the segment from `start` to `end`. */
export function distanceToSegment(
  point: Point2,
  start: Point2,
  end: Point2,
): number {
  const [dx, dy] = [end[0] - start[0], end[1] - start[1]];
  const length2 = dx * dx + dy * dy;
  const along =
    length2 === 0
      ? 0
      : clamp(
          ((point[0] - start[0]) * dx + (point[1] - start[1]) * dy) / length2,
        );
  return Math.hypot(
    point[0] - (start[0] + along * dx),
    point[1] - (start[1] + along * dy),
  );
}

/** `point` turned by `radians` about the origin: clockwise on the screen,
 *  where y points down, as `polar` and the model's matrices turn. */
export function turned([x, y]: Point2, radians: number): Point2 {
  const cosine = Math.cos(radians);
  const sine = Math.sin(radians);
  return [x * cosine - y * sine, x * sine + y * cosine];
}

/** `points` turned `degrees` about the origin (`turned`), then moved by
 *  `by`. */
export function placed(
  points: readonly Point2[],
  degrees: number,
  by: Point2 = [0, 0],
): Point2[] {
  return points.map((point) => {
    const [x, y] = turned(point, radians(degrees));
    return [by[0] + x, by[1] + y];
  });
}

/** The signed area inside a closed outline: positive if it runs
 *  counterclockwise (y up). */
export function signedArea(points: readonly Point2[]): number {
  let sum = 0;
  for (const [index, [x0, y0]] of points.entries()) {
    const [x1, y1] = at(points, (index + 1) % points.length);
    sum += x0 * y1 - x1 * y0;
  }
  return sum / 2;
}

/** The indices to keep of `count` samples so that a straight blend between
 *  two kept ones is within `tolerance` of each sample between them:
 *  Douglas–Peucker. `error(index, from, to)` is sample `index`'s distance
 *  from the blend of samples `from` and `to`. The first and last are kept,
 *  and those at the indices `pinned`. */
export function keptSamples(
  count: number,
  error: (index: number, from: number, to: number) => number,
  tolerance: number,
  pinned: readonly number[] = [],
): number[] {
  check(count >= 2, "fewer than two samples");
  const ends = [...new Set([0, count - 1, ...pinned])].sort(
    (first, second) => first - second,
  );
  check(
    ends.every(
      (index) => Number.isInteger(index) && index >= 0 && index < count,
    ),
    "a pinned sample outside the samples",
  );
  const keep = new Set<number>(ends);
  const spans = ends
    .slice(1)
    .map((to, index): [number, number] => [at(ends, index), to]);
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
