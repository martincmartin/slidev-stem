// Points and closed polygons in the plane: turns, edges, what is inside a
// polygon, and how far a point is from it. The meshes (mesh.ts), the watch's
// teeth, callouts and drawing (watch/) and the escapement's solver
// (art/escapement-motion.ts) share these.

import { at } from "./checked.ts";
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
