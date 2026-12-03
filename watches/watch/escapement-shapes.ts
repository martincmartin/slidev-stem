// The escapement's outlines: the escape wheel, the pallet fork and its stones,
// and the impulse jewel, each in its own group's frame. The drawing
// (generate.ts), the callouts (callouts.ts) and the solver of the motion
// (art/escapement-motion.ts) all take them from here, so they see one shape.
// This module loads no motion: the solver writes the motion that the model
// reads (docs/watch.md, "The escapement's contacts").

import { at } from "../webgl/checked.ts";
import type { Point2 } from "../webgl/mesh.ts";
import { placed } from "../webgl/polygon.ts";
import type { Design } from "./design.ts";
import type { Path } from "./path.ts";
import { dShape, escapeOutline, polar } from "./shapes.ts";

export const JEWEL_RADIUS = 6;
/** The impulse jewel is a D, as in a Swiss lever: its flat faces the fork,
 *  this far from its centre. */
export const JEWEL_FLAT_OFFSET = JEWEL_RADIUS / 3;

/** The pallet fork's outline, its stones (exit, then entry), and where the
 *  pallet's leader aims. */
export interface ForkShapes {
  readonly outline: Point2[];
  readonly stones: [Point2[], Point2[]];
  readonly aim: Point2;
}

/** The fork's outline and stones: the design's (along, across) turned to
 *  the fork's heading and `bank` degrees more, then moved by `by`. By
 *  default, in the fork group's frame, at its centre line. */
export function forkShapes(
  design: Design,
  bank = 0,
  by: Point2 = [0, 0],
): ForkShapes {
  const turn = design.fork.heading + bank;
  const [exit, entry] = design.fork.stones;
  return {
    outline: placed(design.fork.outline, turn, by),
    stones: [placed(exit, turn, by), placed(entry, turn, by)],
    aim: at(placed([design.fork.aim], turn, by), 0),
  };
}

/** The escape wheel's outline about its arbor, with the train at rest. */
export function escapeWheelPath(design: Design): Path {
  const { escape } = design.train;
  return escapeOutline(
    escape.teeth,
    escape.inner,
    escape.outer,
    design.escapePhase,
    design.escapeTooth,
  );
}

/** The impulse jewel about the balance's arbor, with the balance at rest. */
export function jewelPath(design: Design): Path {
  const { impulsePinRadius, pinDirection } = design.balance;
  return dShape(
    polar(impulsePinRadius, pinDirection),
    JEWEL_RADIUS,
    JEWEL_FLAT_OFFSET,
    pinDirection,
  );
}
