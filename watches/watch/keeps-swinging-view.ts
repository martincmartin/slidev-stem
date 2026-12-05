// The Keeps Swinging slide's view: the pallet fork from end to end, its stones and
// its notch with the jewel, as large as it fits under the slide's title and
// above its caption (docs/watch.md, "The Keeps Swinging slide"). A fitted view of the
// fork would frame the whole circle that the fork could sweep about its
// pivot (a turning part's extent), about half of the slide's height; this
// frames the fork's own outline, at both ends of its swing.

import type { Point2 } from "../webgl/mesh.ts";
import type { View } from "../webgl/scene.ts";
import { startBank } from "./design.ts";
import type { Design } from "./design.ts";
import { forkShapes, JEWEL_RADIUS } from "./escapement-shapes.ts";
import { polar } from "./shapes.ts";
import { viewAt } from "./whole-watch.ts";
import type { Layer } from "./whole-watch.ts";

/** Slide px: where the fork goes, under the title and above the caption. */
const KEEPS_SWINGING_BOX = {
  left: 40,
  right: 940,
  top: 100,
  bottom: 495,
} as const;

/** The view `keeps swinging`, with its pivot at the middle of the fork's `layer`. */
export function keepsSwingingView(design: Design, layer: Layer): View {
  const { bank } = design.timing;
  const { balance } = design;
  // from the watch's centre, as `viewAt` takes them
  const points: Point2[] = [0, 1].flatMap((window) => {
    const shapes = forkShapes(
      design,
      -startBank(window === 0 ? 0 : 1, bank),
      design.fork.pivot,
    );
    return [...shapes.outline, ...shapes.stones.flat()];
  });
  const [jewelX, jewelY] = polar(
    balance.impulsePinRadius,
    balance.pinDirection,
    balance.arbor,
  );
  points.push(
    [jewelX - JEWEL_RADIUS, jewelY - JEWEL_RADIUS],
    [jewelX + JEWEL_RADIUS, jewelY + JEWEL_RADIUS],
  );
  const xs = points.map(([x]) => x);
  const ys = points.map(([, y]) => y);
  const [left, right] = [Math.min(...xs), Math.max(...xs)];
  const [top, bottom] = [Math.min(...ys), Math.max(...ys)];
  const scale = Math.min(
    (KEEPS_SWINGING_BOX.right - KEEPS_SWINGING_BOX.left) / (right - left),
    (KEEPS_SWINGING_BOX.bottom - KEEPS_SWINGING_BOX.top) / (bottom - top),
  );
  // the box's middle, on the slide, at the fork's middle; `viewAt` puts its
  // point at the slide's middle, so move the point by the difference
  const boxMiddle: Point2 = [
    (KEEPS_SWINGING_BOX.left + KEEPS_SWINGING_BOX.right) / 2,
    (KEEPS_SWINGING_BOX.top + KEEPS_SWINGING_BOX.bottom) / 2,
  ];
  const point: Point2 = [
    (left + right) / 2 - (boxMiddle[0] - design.canvas.width / 2) / scale,
    (top + bottom) / 2 - (boxMiddle[1] - design.canvas.height / 2) / scale,
  ];
  return viewAt(
    design,
    "keeps swinging",
    point,
    (layer.bottom + layer.top) / 2,
    scale,
  );
}
