// The Whole Watch slide's stops: where the camera looks at each one, made from the
// design, so that a stop follows its touch if the design moves it. Each view
// puts its point at the middle of the slide, at the zoom that the user chose
// in the explorer; the slide's frontmatter gives the tilt and the turn
// (docs/watch.md, "The Whole Watch slide"; tasks/2026-10-12-victory-lap/PLAN.md).

import type { Point2 } from "../webgl/mesh.ts";
import type { View } from "../webgl/scene.ts";
import type { Design, Wheel } from "./design.ts";
import { polar, toward } from "./shapes.ts";

/** The lowest and highest heights of a part. */
export interface Layer {
  readonly bottom: number;
  readonly top: number;
}

/** The heights of the parts that the stops look at: each touch is at the
 *  middle of its wheel's body, where the wheel's teeth meet the pinion. */
export interface WholeWatchLayers {
  /** A wheel of the train's body. */
  readonly wheel: (wheel: Wheel) => Layer;
  readonly hourWheel: Layer;
  readonly jewel: Layer;
}

/** Slide px a world unit, at each stop: the user's choices in the explorer
 *  and in the deck (2026-10-12). */
const WHOLE_WATCH_ZOOM = {
  motionWorks: 8,
  barrel: 3.5,
  barrelTouch: 15,
  centreTouch: 8.5,
  thirdTouch: 10,
  fourthTouch: 10,
  pallet: 10,
  jewel: 9,
} as const;

/** The point on `driver`'s pitch circle, toward `driven`'s arbor: where
 *  its teeth meet the other's leaves (or the pallet's stones). */
function touch(driver: Point2, radius: number, driven: Point2): Point2 {
  return toward(driver, driven, radius);
}

function middle(layer: Layer): number {
  return (layer.bottom + layer.top) / 2;
}

/** A view named `name`, at `scale` slide px a world unit, centred on
 *  `point` (from the watch's centre) at `height`: its pivot is there. */
export function viewAt(
  design: Design,
  name: string,
  point: Point2,
  height: number,
  scale: number,
): View {
  const x = design.watchCentre[0] + point[0];
  const y = design.watchCentre[1] + point[1];
  return {
    name,
    scale,
    shift: [
      design.canvas.width / 2 - scale * x,
      design.canvas.height / 2 - scale * y,
    ],
    pivot: [x, y, height],
  };
}

/** The Whole Watch slide's views, in the order of its stops. */
export function wholeWatchViews(
  design: Design,
  layers: WholeWatchLayers,
): View[] {
  const { barrel, centre, third, fourth, escape } = design.train;
  const { hour, minute } = design.motionWorks;
  const { balance, fork } = design;
  const wheelTouch = (driver: Wheel, driven: Wheel): [Point2, number] => [
    touch(driver.arbor, driver.pitchRadius, driven.arbor),
    middle(layers.wheel(driver)),
  ];
  // design points are from the watch's centre; a view's are on the slide
  const view = (
    name: string,
    [point, height]: [Point2, number],
    scale: number,
  ): View => viewAt(design, name, point, height, scale);
  return [
    view(
      "whole watch motion works",
      [
        touch(hour.arbor, hour.pitchRadius, minute.arbor),
        middle(layers.hourWheel),
      ],
      WHOLE_WATCH_ZOOM.motionWorks,
    ),
    view(
      "whole watch barrel",
      [barrel.arbor, middle(layers.wheel(barrel))],
      WHOLE_WATCH_ZOOM.barrel,
    ),
    view(
      "whole watch barrel touch",
      wheelTouch(barrel, centre),
      WHOLE_WATCH_ZOOM.barrelTouch,
    ),
    view(
      "whole watch centre touch",
      wheelTouch(centre, third),
      WHOLE_WATCH_ZOOM.centreTouch,
    ),
    view(
      "whole watch third touch",
      wheelTouch(third, fourth),
      WHOLE_WATCH_ZOOM.thirdTouch,
    ),
    view(
      "whole watch fourth touch",
      wheelTouch(fourth, escape),
      WHOLE_WATCH_ZOOM.fourthTouch,
    ),
    // the pallet's stones reach the escape wheel's teeth on the line from
    // its arbor to the fork's pivot
    view(
      "whole watch pallet",
      [
        touch(escape.arbor, escape.pitchRadius, fork.pivot),
        middle(layers.wheel(escape)),
      ],
      WHOLE_WATCH_ZOOM.pallet,
    ),
    // the jewel in the fork's notch, with the balance at rest
    view(
      "whole watch jewel",
      [
        polar(balance.impulsePinRadius, balance.pinDirection, balance.arbor),
        middle(layers.jewel),
      ],
      WHOLE_WATCH_ZOOM.jewel,
    ),
  ];
}
