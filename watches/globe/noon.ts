// The Longitude From Time slide on the globe (docs/globe.md, "The Longitude
// From Time slide"): the camera stays with the Sun, and the Earth turns under
// both. So the turn is a move of the camera between three views, an hour of
// longitude apart. The meridians and the two places are on the globe, and turn
// with it. The noon line stays with the camera: its group turns as the camera
// does. So does a clock, on Greenwich's time: the camera's turn sets its hands,
// so they cannot leave the Earth, on a step, a jump or a printed page. The
// labels of the places and the meridians, and the ship, ride the globe too:
// StoryMaps.vue moves them after each frame (`noonMarksAt`). No DOM: the tests
// run it in Node.

import { axesAcross, radians } from "../webgl/math.ts";
import type { Matrix4 } from "../webgl/math.ts";
import { viewRotation } from "../webgl/orbit.ts";
import { slidePoint } from "../webgl/renderer.ts";
import { INKS } from "../webgl/scene.ts";
import type {
  CameraAngles,
  CameraPose,
  Colour,
  Group,
  Line,
  LineStyle,
  Mesh,
  Piece,
  Vec3,
} from "../webgl/scene.ts";
import type { LonLat } from "./earth.ts";
import { CENTRE, EARTH_RADIUS, RADIUS, globeView, toSphere } from "./globe.ts";
import type { GlobeCamera } from "./globe.ts";

export const GREENWICH: LonLat = [0, 51.5];
/** South of Greenwich's parallel: only its longitude carries the story. */
export const SHIP: LonLat = [-30, 45];
/** Where the globe is on the slide, in slide px, and the latitude that the
 *  camera looks down at: high enough for some night, low enough for an Earth
 *  that is nearly upright (the visual-language task, section 18). */
export const NOON_GLOBE = {
  at: [350, 304],
  radius: 180,
  lat: 30,
} as const;

/** A point on the slide, in slide px. */
export type SlidePoint = readonly [number, number];

/** The clock, a pocket watch: its parts, in slide px from its centre, up
 *  positive (docs/globe.md, "The Longitude From Time slide"). The meshes draw
 *  all but the numerals and the word under it, which NoonSky.vue draws over the
 *  canvas. */
export const CLOCK_PARTS = {
  /** The case, and the dial inside it. */
  caseRadius: 80,
  dialRadius: 72,
  /** The track: a circle, with a mark inside it at each five minutes. */
  trackRadius: 67,
  markLength: 7,
  /** The numerals: the centre of each, and their type's size (17 px, the
   *  floor: stem/docs/legibility.md, "Text sizes"). The numerals are over the
   *  canvas, so the hands stop short of them. */
  numeralRadius: 47,
  numeralSize: 17,
  hourLength: 31,
  minuteLength: 37,
  /** The bow's centre, above the case, and its outer and inner half-widths
   *  and half-heights. */
  bowAt: 99,
  bow: { width: 15, height: 12 },
  bowHole: { width: 9.5, height: 6.5 },
  /** The baseline of the word under the case. */
  wordBelow: 105,
} as const;

/** The clock's extent beyond its centre, in slide px, with its outlines:
 *  `top` is the bow's, `side` and `bottom` the case's. The word under it is
 *  text, and measures itself. */
export const CLOCK_EXTENT = {
  top: CLOCK_PARTS.bowAt + CLOCK_PARTS.bow.height + 1,
  side: CLOCK_PARTS.caseRadius + 1.5,
  bottom: CLOCK_PARTS.caseRadius + 1.5,
} as const;

/** Where the clock is on the slide, in slide px: in the room at the globe's
 *  upper left, near the ship and Greenwich. The title is short enough to clear
 *  it. */
export const NOON_CLOCK_AT: SlidePoint = [100, 134];

/** Slide px from the clock's case to the globe, in an article's figure. */
export const FIGURE_CLOCK_GAP = 20;
/** Slide px from the clock's case to the slide's left edge, in a figure. */
const FIGURE_CLOCK_INSET = 4;
/** Where the clock is in an article's figure: left of the globe, near
 *  Greenwich's height, and up from it as far as gives the case
 *  `FIGURE_CLOCK_GAP` to the globe. Level with Greenwich, the case is 11 px
 *  from the globe. The figure shows no title, and a clock above the globe
 *  would make the figure taller than its picture. */
export const FIGURE_CLOCK_AT: SlidePoint = ((): SlidePoint => {
  const x = CLOCK_EXTENT.side + FIGURE_CLOCK_INSET;
  const apart = NOON_GLOBE.radius + CLOCK_EXTENT.side + FIGURE_CLOCK_GAP;
  const across = NOON_GLOBE.at[0] - x;
  return [x, NOON_GLOBE.at[1] - Math.sqrt(apart ** 2 - across ** 2)];
})();

/** The Earth has turned by this many degrees from one view to the other. */
const TURNED = -SHIP[0];
/** Degrees between two meridians: what the Earth turns in an hour. */
const MERIDIAN_STEP = 15;
/** Where a meridian stops: past this, 24 solid lines make a black star at the
 *  North Pole. The noon line goes on to the pole. */
const MERIDIAN_LAT = 80;
/** Degrees between the points of a line: under 0.02 px from the sphere at this
 *  slide's radius. */
const LINE_STEP = 1;
/** Slide px: a place's dot, and the paper around it. */
const DOT_RADIUS = 6;
const HALO_RADIUS = 8;
const DISC_SIDES = 32;
/** Slide px that each stands off the globe. A line stands off it so that the
 *  land's faces, which are near the sphere, do not hide it in places. A dot's
 *  paper hides the lines under it, so it stands higher than a line by more than
 *  the renderer's `HIDDEN_LINE_TOLERANCE`. */
const LINE_LIFT = 1;
const HALO_LIFT = 1.5;
const DOT_LIFT = 2;

/** World units to a slide px, in these views. */
const WORLD_PER_PX = RADIUS / NOON_GLOBE.radius;

const camera = (name: string, lon: number): GlobeCamera => ({
  name,
  centre: [lon, NOON_GLOBE.lat],
  at: NOON_GLOBE.at,
  kmPerPx: EARTH_RADIUS / NOON_GLOBE.radius,
});
/** The views, an hour apart: it is noon on the meridian at the middle of
 *  each. */
const NOON_IN_GREENWICH = camera("noon in greenwich", 0);
const NOON_AT_SHIP = camera("noon at the ship", -TURNED);
export const NOON_CAMERAS: readonly GlobeCamera[] = [
  NOON_IN_GREENWICH,
  camera("noon an hour later", -MERIDIAN_STEP),
  NOON_AT_SHIP,
];

/** The longitudes that have a degree label on the slide, at the camera's
 *  latitude, with a gap in the line for it. The noon line reaches each label at
 *  that latitude, so it has the gap too. */
const LABELLED = [0, -15, -30];
/** Degrees of latitude on each side of a label: about 13 slide px. */
const LABEL_GAP = 4;
/** The latitude of the degree labels: south of the ship. */
const LABEL_LAT = 20;

/** The ship's icon (SHIP_PARTS in stories.ts), smaller than on a story map. */
export const NOON_SHIP_SCALE = 0.8;

/** A label that rides the globe: its words, at a place, `offset` px across from
 *  it, on the side that `anchor` gives. `degrees` is a meridian's label, on its
 *  line, in the gap for it. */
export interface NoonLabel {
  readonly words: string;
  readonly place: LonLat;
  readonly offset: number;
  readonly anchor: "start" | "middle";
  readonly degrees: boolean;
}

/** Greenwich's label stands beside its dot, clear of the dot's paper. */
const LABEL_OFFSET = 12;
export const NOON_LABELS: readonly NoonLabel[] = [
  {
    words: "Greenwich",
    place: GREENWICH,
    offset: LABEL_OFFSET,
    anchor: "start",
    degrees: false,
  },
  ...LABELLED.map((lon): NoonLabel => ({
    words: `${String(Math.abs(lon))}°`,
    place: [lon, LABEL_LAT],
    offset: 0,
    anchor: "middle",
    degrees: true,
  })),
];

/** How near a pose's numbers must be to the slide's views. */
const POSE_TOLERANCE = 1e-6;
const FROM_VIEW = globeView(NOON_IN_GREENWICH);
const TO_VIEW = globeView(NOON_AT_SHIP);

/** Whether a frame's camera is on the Earth's turn of this slide: from its
 *  first view to its last. As a story map shows near its own view, the labels
 *  need no key of their own. */
function onTheTurn(pose: CameraPose): boolean {
  const near = (first: number, second: number): boolean =>
    Math.abs(first - second) <= POSE_TOLERANCE;
  const [fromTurn, toTurn] = [
    FROM_VIEW.angles?.turn ?? 0,
    TO_VIEW.angles?.turn ?? 0,
  ];
  return (
    near(pose.tilt, FROM_VIEW.angles?.tilt ?? 0) &&
    near(pose.view.scale, FROM_VIEW.scale) &&
    near(pose.view.shift[0], FROM_VIEW.shift[0]) &&
    near(pose.view.shift[1], FROM_VIEW.shift[1]) &&
    pose.turn >= Math.min(fromTurn, toTurn) - POSE_TOLERANCE &&
    pose.turn <= Math.max(fromTurn, toTurn) + POSE_TOLERANCE
  );
}

/** Where the marks that ride the globe show on the slide, in slide px. */
export interface NoonMarks {
  /** Each of `NOON_LABELS`'s places, in its order. */
  readonly labels: readonly (readonly [number, number])[];
  readonly ship: readonly [number, number];
}

/** The marks for a frame at `pose`, or null if the camera is not on the Earth's
 *  turn. */
export function noonMarksAt(
  pose: CameraPose,
  slide: readonly [number, number],
): NoonMarks | null {
  if (!onTheTurn(pose)) return null;
  const at = (place: LonLat): readonly [number, number] => {
    const [x, y] = slidePoint(pose, slide, toSphere(place));
    return [x, y];
  };
  return {
    labels: NOON_LABELS.map(({ place }) => at(place)),
    ship: at(SHIP),
  };
}

const MERIDIAN: LineStyle = { ink: INKS.ink, opacity: 1, width: 2 };
const NOON_LINE: LineStyle = { ink: INKS.second, opacity: 1, width: 4 };
const PAPER: Colour = { ink: INKS.paper, opacity: 1 };
/** The clock's case, bow, pendant and crown: faces in the muted wash, with
 *  muted lines, as the watch's case (docs/watch.md). The dial is the paper. */
const CASE_FACE: Colour = { ink: INKS.mutedWash, opacity: 1 };
const CASE_EDGE: LineStyle = { ink: INKS.muted, opacity: 1, width: 3 };
/** The edges of the bow, the pendant, the crown and the dial, and the dial's
 *  track. Solid: ink at 0.5 shows a dark dot at each join of a circle. */
const CASE_DETAIL: LineStyle = { ink: INKS.muted, opacity: 1, width: 2 };
const FIVE_MINUTES: LineStyle = { ink: INKS.ink, opacity: 1, width: 3 };
/** The hands and the pivot: blued steel, in the subject's navy. */
const STEEL: Colour = { ink: INKS.subject, opacity: 1 };
/** The edge of the hands, the pivot and the hour hand's eye: a line in the
 *  steel's navy. The renderer antialiases a line but not a face, so each of
 *  these faces is smaller by half the line's width, and its line draws its
 *  edge. */
const STEEL_EDGE: LineStyle = { ink: INKS.subject, opacity: 1, width: 2 };
const EDGE_HALF = STEEL_EDGE.width / 2;
/** Sides of the clock's circles and ellipses, and points on each curve of the
 *  hour hand's spade. */
const CLOCK_SIDES = 96;
const SPADE_STEPS = 12;
/** The pendant, and the crown on it, in slide px from the clock's centre:
 *  half their widths, and their bottoms and tops. The case hides the pendant's
 *  bottom. */
const PENDANT = { half: 6, bottom: 77, top: 89 } as const;
const CROWN = { half: 9, bottom: 84, top: 92 } as const;
/** How much of the hour hand is its shaft, and half the shaft's width; the
 *  spade is the rest. */
const SPADE_SHAFT = 0.55;
const SHAFT_HALF = 1.6;
const EYE_RADIUS = 1.6;
/** Half the minute hand's width at the centre. It narrows to a point, which
 *  its edge's round end makes 2 px wide. */
const MINUTE_HALF = 2;
const HAND_TAIL = 9;
const PIVOT_RADIUS = 4.5;
/** Each part's height toward the viewer, in slide px. Each part hides the
 *  lines under it, so each stands more than the renderer's
 *  `HIDDEN_LINE_TOLERANCE` above the one below it. */
const CLOCK_HEIGHTS = {
  bow: -3,
  pendant: -2,
  crown: -1,
  case: 0,
  dial: 1,
  hourHand: 2,
  eye: 2.5,
  minuteHand: 3,
  pivot: 4,
} as const;

/** The noon line's group: its matrix keeps the line under the camera. */
export const NOON_GROUP: Group = { name: "the noon line", parent: null };
/** The noon line's piece, a mark on the globe for one slide. */
export const NOON_PIECE = "noon";
/** The clock's groups: the dial stays on the slide, and each hand turns on
 *  it. */
export const DIAL_GROUP: Group = { name: "the clock's dial", parent: null };
export const HOUR_GROUP: Group = {
  name: "the clock's hour hand",
  parent: null,
};
export const MINUTE_GROUP: Group = {
  name: "the clock's minute hand",
  parent: null,
};

/** Hours since noon in Greenwich, for a camera at `turn`: the Earth turns 15
 *  degrees an hour (`facing` in globe.ts). */
export function hoursAt(turn: number): number {
  return (90 - turn) / MERIDIAN_STEP;
}

/** A matrix (4 x 4, column-major) that draws in slide px on the slide, about
 *  the clock's centre, whichever way the camera looks: x to the right, y up, z
 *  toward the viewer, turned `clockwise` degrees, with the clock at `clockAt`.
 *  The camera's axes are those of `viewProjection` in webgl/renderer.ts. */
function clockMatrix(
  angles: CameraAngles,
  clockAt: SlidePoint,
  clockwise: number,
): Matrix4 {
  // the view's right and up (minus its down), in the world
  const [right, down, toward] = viewRotation(angles);
  const up: Vec3 = [-down[0], -down[1], -down[2]];
  const [cos, sin] = [
    Math.cos(radians(clockwise)),
    Math.sin(radians(clockwise)),
  ];
  const [across, above] = [
    clockAt[0] - NOON_GLOBE.at[0],
    NOON_GLOBE.at[1] - clockAt[1],
  ];
  const column = (x: number, y: number): number[] =>
    [0, 1, 2].map(
      (axis) => WORLD_PER_PX * (x * (right[axis] ?? 0) + y * (up[axis] ?? 0)),
    );
  return Float32Array.from([
    ...column(cos, -sin),
    0,
    ...column(sin, cos),
    0,
    ...toward.map((axis) => WORLD_PER_PX * axis),
    0,
    ...column(across, above).map(
      (offset, axis) => offset + (CENTRE[axis] ?? 0),
    ),
    1,
  ]);
}

/** The matrix of each of the slide's groups, for a frame whose camera is at
 *  `angles`, with the clock at `clockAt`: `NOON_CLOCK_AT` on the slide, or
 *  `FIGURE_CLOCK_AT` in an article's figure. */
export function noonMatrices(
  angles: CameraAngles,
  clockAt: SlidePoint,
): [Group, Matrix4][] {
  const hours = hoursAt(angles.turn);
  return [
    [NOON_GROUP, noonMatrix(angles.turn)],
    [DIAL_GROUP, clockMatrix(angles, clockAt, 0)],
    [HOUR_GROUP, clockMatrix(angles, clockAt, hours * 30)],
    [MINUTE_GROUP, clockMatrix(angles, clockAt, hours * 360)],
  ];
}

/** The noon line's matrix (4 x 4, column-major), for a camera at `turn`: it
 *  takes the line, drawn at longitude 0 about the origin, to the longitude
 *  that the camera faces (`facing` in globe.ts). */
export function noonMatrix(turn: number): Matrix4 {
  const lon = radians(turn - 90);
  const [cos, sin] = [Math.cos(lon), Math.sin(lon)];
  return Float32Array.from([
    cos,
    -sin,
    0,
    0,
    sin,
    cos,
    0,
    0,
    0,
    0,
    1,
    0,
    ...CENTRE,
    1,
  ]);
}

/** Radius of a line off the globe, in world units. */
const LINE_RADIUS = RADIUS + LINE_LIFT * WORLD_PER_PX;

/** The latitudes from `north` down to `south`. */
function latitudes(north: number, south: number): number[] {
  const lats: number[] = [];
  for (let at = north; at >= south; at -= LINE_STEP) lats.push(at);
  return lats;
}

/** A line from `lat` north to `lat` south, as its runs of latitudes on each
 *  side of a label. */
function aroundLabel(lat: number): number[][] {
  return [
    latitudes(lat, LABEL_LAT + LABEL_GAP),
    latitudes(LABEL_LAT - LABEL_GAP, -lat),
  ];
}

function meridians(): Line[] {
  const lines: Line[] = [];
  for (let lon = -180; lon < 180; lon += MERIDIAN_STEP) {
    const runs = LABELLED.includes(lon)
      ? aroundLabel(MERIDIAN_LAT)
      : [latitudes(MERIDIAN_LAT, -MERIDIAN_LAT)];
    for (const run of runs) {
      lines.push({
        points: run.map((lat): Vec3 => {
          const on = toSphere([lon, lat]);
          const out = LINE_RADIUS / RADIUS;
          return [
            CENTRE[0] + (on[0] - CENTRE[0]) * out,
            CENTRE[1] + (on[1] - CENTRE[1]) * out,
            CENTRE[2] + (on[2] - CENTRE[2]) * out,
          ];
        }),
        closed: false,
        style: MERIDIAN,
      });
    }
  }
  return lines;
}

function noonLine(): Line[] {
  return aroundLabel(90).map((run) => ({
    points: run.map((lat): Vec3 => {
      const phi = radians(lat);
      return [LINE_RADIUS * Math.cos(phi), 0, LINE_RADIUS * Math.sin(phi)];
    }),
    closed: false,
    style: NOON_LINE,
  }));
}

/** A disc on the globe at `place`, `lift` slide px off it, as triangles. */
function discAt(place: LonLat, radius: number, lift: number): number[] {
  const on = toSphere(place);
  const up: Vec3 = [
    (on[0] - CENTRE[0]) / RADIUS,
    (on[1] - CENTRE[1]) / RADIUS,
    (on[2] - CENTRE[2]) / RADIUS,
  ];
  const [across, along] = axesAcross(up);
  const point = (side: number): number[] => {
    const angle = (2 * Math.PI * side) / DISC_SIDES;
    return [0, 1, 2].map(
      (axis) =>
        (on[axis] ?? 0) +
        WORLD_PER_PX *
          (lift * (up[axis] ?? 0) +
            radius * Math.cos(angle) * (across[axis] ?? 0) +
            radius * Math.sin(angle) * (along[axis] ?? 0)),
    );
  };
  const triangles: number[] = [];
  const middle = [0, 1, 2].map(
    (axis) => (on[axis] ?? 0) + WORLD_PER_PX * lift * (up[axis] ?? 0),
  );
  for (let side = 0; side < DISC_SIDES; side++) {
    triangles.push(...middle, ...point(side), ...point(side + 1));
  }
  return triangles;
}

function noonMesh(
  name: string,
  group: Group | null,
  fill: Colour | null,
  lineOrder: number,
  triangles: readonly number[],
  lines: readonly Line[],
): Mesh {
  return {
    name,
    part: "globe",
    group,
    fill,
    holdout: false,
    lineOrder,
    overlay: false,
    dynamic: false,
    triangles: new Float32Array(triangles),
    lines,
    silhouetteEdges: [],
  };
}

/** A point in the clock's own px: x to the right, y up. */
type ClockPoint = readonly [number, number];

/** The points of an ellipse about (0, `centreY`), counterclockwise from 3
 *  o'clock. */
function ellipse(width: number, height: number, centreY = 0): ClockPoint[] {
  return Array.from({ length: CLOCK_SIDES }, (_, side): ClockPoint => {
    const angle = (2 * Math.PI * side) / CLOCK_SIDES;
    return [width * Math.cos(angle), centreY + height * Math.sin(angle)];
  });
}

/** A rectangle's corners. */
function rectangle(half: number, bottom: number, top: number): ClockPoint[] {
  return [
    [-half, bottom],
    [half, bottom],
    [half, top],
    [-half, top],
  ];
}

/** A shape that every point of its outline can see from `centre`, as
 *  triangles at height `z`. */
function fan(
  outline: readonly ClockPoint[],
  centre: ClockPoint,
  z: number,
): number[] {
  const triangles: number[] = [];
  outline.forEach((point, index) => {
    const next = outline[(index + 1) % outline.length] ?? point;
    triangles.push(...centre, z, ...point, z, ...next, z);
  });
  return triangles;
}

/** The band between two outlines of as many points, as triangles at height
 *  `z`. */
function band(
  outer: readonly ClockPoint[],
  inner: readonly ClockPoint[],
  z: number,
): number[] {
  const triangles: number[] = [];
  outer.forEach((point, index) => {
    const next = (index + 1) % outer.length;
    const [nextOuter, own, nextInner] = [
      outer[next] ?? point,
      inner[index] ?? point,
      inner[next] ?? point,
    ];
    triangles.push(...point, z, ...nextOuter, z, ...own, z);
    triangles.push(...own, z, ...nextOuter, z, ...nextInner, z);
  });
  return triangles;
}

/** A closed line through `outline`, at height `z`. */
function loop(
  outline: readonly ClockPoint[],
  z: number,
  style: LineStyle,
): Line {
  return {
    points: outline.map(([x, y]): Vec3 => [x, y, z]),
    closed: true,
    style,
  };
}

/** The points of a cubic Bezier curve after its start. */
function cubic(
  start: ClockPoint,
  first: ClockPoint,
  second: ClockPoint,
  end: ClockPoint,
): ClockPoint[] {
  return Array.from({ length: SPADE_STEPS }, (_, step): ClockPoint => {
    const t = (step + 1) / SPADE_STEPS;
    const weights = [
      (1 - t) ** 3,
      3 * t * (1 - t) ** 2,
      3 * t ** 2 * (1 - t),
      t ** 3,
    ];
    const along = (axis: 0 | 1): number =>
      [start, first, second, end].reduce(
        (sum, point, index) => sum + (weights[index] ?? 0) * point[axis],
        0,
      );
    return [along(0), along(1)];
  });
}

/** A face, and the line that draws its edge (`STEEL_EDGE`). */
interface EdgedFace {
  readonly triangles: number[];
  readonly edge: Line;
}

/** A face inside `outline`, which every point of it can see from `centre`,
 *  with its edge, at height `z`. */
function edged(
  outline: readonly ClockPoint[],
  centre: ClockPoint,
  z: number,
): EdgedFace {
  return {
    triangles: fan(outline, centre, z),
    edge: loop(outline, z, STEEL_EDGE),
  };
}

/** The hour hand, pointing up (to 12): a shaft with a short tail, and a spade
 *  at its tip, with an eye in the paper's colour. Its outline is half the
 *  edge's width inside the hand's. */
function hourHand(): { steel: EdgedFace; eye: EdgedFace } {
  const { hourHand, eye } = CLOCK_HEIGHTS;
  const shaft = SPADE_SHAFT * CLOCK_PARTS.hourLength;
  const head = CLOCK_PARTS.hourLength - shaft;
  const [low, high] = [shaft + 0.05 * head, shaft + 0.6 * head];
  const [lobe, widest] = [9 - EDGE_HALF, 9.5 - EDGE_HALF];
  const half = SHAFT_HALF - EDGE_HALF;
  const tail = -HAND_TAIL + EDGE_HALF;
  const tip: ClockPoint = [0, CLOCK_PARTS.hourLength - EDGE_HALF];
  const base: ClockPoint = [-half, shaft];
  const outline: ClockPoint[] = [
    [-half, tail],
    base,
    ...cubic(base, [-lobe, low], [-widest, high], tip),
    ...cubic(tip, [widest, high], [lobe, low], [half, shaft]),
    [half, tail],
  ];
  const eyeAt = shaft + 0.32 * head;
  // the eye's edge is steel, so its paper is larger by half the edge's width
  const eyeRadius = EYE_RADIUS + EDGE_HALF;
  return {
    steel: edged(outline, [0, eyeAt], hourHand),
    eye: edged(ellipse(eyeRadius, eyeRadius, eyeAt), [0, eyeAt], eye),
  };
}

/** The minute hand, pointing up (to 12): a slim poker, with a short tail. */
function minuteHand(): EdgedFace {
  const half = MINUTE_HALF - EDGE_HALF;
  const tail = -HAND_TAIL + EDGE_HALF;
  const outline: ClockPoint[] = [
    [-half, tail],
    [half, tail],
    [half, 0],
    [0, CLOCK_PARTS.minuteLength - EDGE_HALF],
    [-half, 0],
  ];
  return edged(outline, [0, 0], CLOCK_HEIGHTS.minuteHand);
}

/** The clock's meshes: a pocket watch, from its bow at the back to its pivot
 *  at the front, each part above the one before it. */
function clockMeshes(): Mesh[] {
  const parts = CLOCK_PARTS;
  const heights = CLOCK_HEIGHTS;
  const bowOuter = ellipse(parts.bow.width, parts.bow.height, parts.bowAt);
  const bowInner = ellipse(
    parts.bowHole.width,
    parts.bowHole.height,
    parts.bowAt,
  );
  const pendant = rectangle(PENDANT.half, PENDANT.bottom, PENDANT.top);
  const crown = rectangle(CROWN.half, CROWN.bottom, CROWN.top);
  const caseOutline = ellipse(parts.caseRadius, parts.caseRadius);
  const dial = ellipse(parts.dialRadius, parts.dialRadius);
  // a mark's round end stops at the track's centre, and the track, drawn after
  // the marks, hides it: the mark ends square against the track
  const marks = Array.from({ length: 12 }, (_, hour): Line => {
    const angle = (hour * Math.PI) / 6;
    const end = (at: number): Vec3 => [
      at * Math.sin(angle),
      at * Math.cos(angle),
      heights.dial,
    ];
    return {
      points: [
        end(parts.trackRadius - parts.markLength),
        end(parts.trackRadius - FIVE_MINUTES.width / 2),
      ],
      closed: false,
      style: FIVE_MINUTES,
    };
  });
  const hour = hourHand();
  const minute = minuteHand();
  const pivotRadius = PIVOT_RADIUS - EDGE_HALF;
  const pivot = edged(ellipse(pivotRadius, pivotRadius), [0, 0], heights.pivot);
  return [
    noonMesh(
      "the clock's bow",
      DIAL_GROUP,
      CASE_FACE,
      0,
      band(bowOuter, bowInner, heights.bow),
      [
        loop(bowOuter, heights.bow, CASE_DETAIL),
        loop(bowInner, heights.bow, CASE_DETAIL),
      ],
    ),
    noonMesh(
      "the clock's pendant",
      DIAL_GROUP,
      CASE_FACE,
      0,
      fan(pendant, [0, (PENDANT.bottom + PENDANT.top) / 2], heights.pendant),
      [loop(pendant, heights.pendant, CASE_DETAIL)],
    ),
    noonMesh(
      "the clock's crown",
      DIAL_GROUP,
      CASE_FACE,
      0,
      fan(crown, [0, (CROWN.bottom + CROWN.top) / 2], heights.crown),
      [loop(crown, heights.crown, CASE_DETAIL)],
    ),
    noonMesh(
      "the clock's case",
      DIAL_GROUP,
      CASE_FACE,
      0,
      fan(caseOutline, [0, 0], heights.case),
      [loop(caseOutline, heights.case, CASE_EDGE)],
    ),
    noonMesh(
      "the clock's dial",
      DIAL_GROUP,
      PAPER,
      0,
      fan(dial, [0, 0], heights.dial),
      [
        loop(dial, heights.dial, CASE_DETAIL),
        ...marks,
        loop(
          ellipse(parts.trackRadius, parts.trackRadius),
          heights.dial,
          CASE_DETAIL,
        ),
      ],
    ),
    noonMesh(
      "the clock's hour hand",
      HOUR_GROUP,
      STEEL,
      0,
      hour.steel.triangles,
      [hour.steel.edge],
    ),
    noonMesh(
      "the clock's hour hand's eye",
      HOUR_GROUP,
      PAPER,
      0,
      hour.eye.triangles,
      [hour.eye.edge],
    ),
    noonMesh(
      "the clock's minute hand",
      MINUTE_GROUP,
      STEEL,
      0,
      minute.triangles,
      [minute.edge],
    ),
    noonMesh("the clock's pivot", DIAL_GROUP, STEEL, 0, pivot.triangles, [
      pivot.edge,
    ]),
  ];
}

/** The slide's meshes on the globe, and its piece: `noon`, which `art: all`
 *  leaves out. A later line covers the coast, whose line order is 1. */
export function noonPiece(): { meshes: Mesh[]; piece: Piece } {
  const meshes = [
    noonMesh("the meridians", null, null, 2, [], meridians()),
    noonMesh("the noon line", NOON_GROUP, null, 3, [], noonLine()),
    noonMesh(
      "the paper around Greenwich",
      null,
      PAPER,
      0,
      discAt(GREENWICH, HALO_RADIUS, HALO_LIFT),
      [],
    ),
    noonMesh(
      "Greenwich",
      null,
      { ink: INKS.ink, opacity: 1 },
      0,
      discAt(GREENWICH, DOT_RADIUS, DOT_LIFT),
      [],
    ),
    ...clockMeshes(),
  ];
  return {
    meshes,
    piece: { name: NOON_PIECE, meshes: new Set(meshes), inAll: false },
  };
}
