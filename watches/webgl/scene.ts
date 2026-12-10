// The types of a scene: what the renderer draws, and what the stage asks for.
// Nothing here knows what the scene shows.
//
// A scene is read-only once it is made: the renderer reads it once, when it
// starts (and again after a context loss), and does not see later changes.
// The only geometry that changes is a dynamic mesh's, through
// `Renderer.updateMesh`. `readonly` cannot cover a `Float32Array`'s contents:
// do not write into a mesh's `triangles` either. `checkScene` checks what the
// renderer assumes.

import type { Orbit } from "./orbit.ts";
import { check, checkFinite } from "./checked.ts";
import { clamp } from "./math.ts";

export type Vec3 = readonly [number, number, number];

/** The house's art colours, by their jobs (docs/illustrations.md, and the
 *  roles in docs/theme.md): those that a scene draws with, and the two that
 *  a flash draws with. This is the one list of them: `INKS` and `Palette`
 *  must each cover it. */
export type InkName =
  | "subject"
  | "subjectWash"
  | "muted"
  | "mutedWash"
  | "ink"
  | "second"
  | "secondWash"
  | "waterWash"
  | "jewel"
  | "jewelWash"
  | "paper";

/** A colour by its job, not its value. A scene's fills and lines point to one
 *  of `INKS`; a `Palette` says which colour each ink is when a renderer
 *  starts, so a scene does not change with the theme. */
export interface Ink {
  /** For reports and export; also the ink's field in a `Palette`. */
  readonly name: InkName;
}

export const INKS = {
  /** The subject's lines: its structure, and what moves. */
  subject: { name: "subject" },
  /** The subject's faces: solid, near the paper. */
  subjectWash: { name: "subjectWash" },
  /** What holds the subject: the frame, the case. */
  muted: { name: "muted" },
  /** The faces of what holds the subject. */
  mutedWash: { name: "mutedWash" },
  /** Detail: tick marks, at half opacity. */
  ink: { name: "ink" },
  /** A flash's lines: "look here". */
  second: { name: "second" },
  /** A flash's faces. */
  secondWash: { name: "secondWash" },
  /** The water itself: a pool's water, a globe's sea. */
  waterWash: { name: "waterWash" },
  /** A jewel's lines: a ruby, beside steel. */
  jewel: { name: "jewel" },
  /** A jewel itself: its fill, darker than a face. */
  jewelWash: { name: "jewelWash" },
  /** The paper: what the scene is drawn on, and what a fill's opacity is
   *  over. As a fill, a face that is the page itself: a globe's land on its
   *  sea (docs/webgl.md, "A face in the paper"). No line is in it. */
  paper: { name: "paper" },
} as const satisfies Readonly<Record<InkName, Ink>>;

/** A flash (docs/illustrations.md, "Flash"): each ink of a flashed part, and
 *  the ink that it is drawn in while the flash is on. Each line goes to the
 *  second, and each wash, the water's too, to the second's wash. The paper
 *  is the page: it does not flash. */
export const FLASH_INKS: ReadonlyMap<Ink, Ink> = new Map<Ink, Ink>([
  [INKS.subject, INKS.second],
  [INKS.muted, INKS.second],
  [INKS.ink, INKS.second],
  [INKS.subjectWash, INKS.secondWash],
  [INKS.mutedWash, INKS.secondWash],
  [INKS.waterWash, INKS.secondWash],
  [INKS.jewel, INKS.second],
  [INKS.jewelWash, INKS.secondWash],
]);

/** `#rrggbb` for each ink, the paper among them. */
export type Palette = Readonly<Record<InkName, string>>;

/** An ink, and how much of it is over the paper. */
export interface Colour {
  readonly ink: Ink;
  readonly opacity: number;
}

/** `width` is in px of the slide (CSS px when the slide is shown at its own
 *  size), at every zoom of the camera. */
export interface LineStyle {
  readonly ink: Ink;
  readonly opacity: number;
  readonly width: number;
}

/** Always drawn. */
export interface Line {
  readonly points: readonly Vec3[];
  readonly closed: boolean;
  readonly style: LineStyle;
}

/** Drawn only where the view turns the surface. */
export interface SilhouetteEdge {
  readonly start: Vec3;
  readonly end: Vec3;
  readonly normalBefore: Vec3;
  readonly normalAfter: Vec3;
  readonly style: LineStyle;
}

/** Its matrix comes with each frame. */
export interface Group {
  readonly name: string;
  /** For reports only: the renderer does not compose matrices. */
  readonly parent: Group | null;
}

/** The geometry of a mesh: all that `Renderer.updateMesh` changes. */
export interface MeshGeometry {
  /** x, y, z of each vertex, three vertices a triangle. */
  readonly triangles: Float32Array;
  readonly lines: readonly Line[];
  readonly silhouetteEdges: readonly SilhouetteEdge[];
}

/** A mesh seen from straight above: the outlines of its top face, closed and
 *  even-odd (as SVG fills them), at `height`, in its group's frame. The
 *  renderer does not read it: a picture with no WebGL draws it (svg.ts). */
export interface Plan {
  readonly outlines: readonly (readonly (readonly [number, number])[])[];
  readonly height: number;
}

export interface Mesh extends MeshGeometry {
  readonly name: string;
  /** The part's name, for reports only: the grouping of the 2D drawing that
   *  the mesh came from. It is not a piece (`Scene.pieces`): one part can
   *  hold several pieces, and their names can differ. */
  readonly part: string;
  readonly group: Group | null;
  /** `null`: lines only (a decal), or a holdout. */
  readonly fill: Colour | null;
  /** `true` for a holdout: a flat face in the paper's colour, with no fill
   *  and no lines, under a part that must look solid (a wheel). It hides what
   *  is under it, faces and lines, at any view (webgl/renderer.ts). */
  readonly holdout: boolean;
  /** The order of the lines: a later mesh's lines cover an earlier one's. */
  readonly lineOrder: number;
  /** `true` for a mark on another mesh's surface: where its faces are at
   *  the same place as the other mesh's, its own show. The renderer moves
   *  its faces' depth a little toward the camera (a polygon offset). */
  readonly overlay: boolean;
  /** `true` if `Renderer.updateMesh` may change its geometry. */
  readonly dynamic: boolean;
  /** Its top face from above, if its top is one flat face that faces up: an
   *  extrusion's, a holdout's. None for a ribbon, a decal, or a mesh moved
   *  by `transformMesh` (the crown, on its side). */
  readonly plan?: Plan;
  /** The view's scales at which the mesh is drawn: from the first, up to
   *  the second. A level of detail (a globe's coast at 1:110m, 1:50m or
   *  1:10m) is a mesh for each range. Default: every scale. */
  readonly scales?: readonly [number, number];
}

export interface View {
  readonly name: string;
  readonly scale: number;
  readonly shift: readonly [number, number];
  readonly pivot: Vec3;
  /** The camera's angles that the view is made for: a slide that names the
   *  view and sets no angles gets them. Default: 0 and 0. */
  readonly angles?: CameraAngles;
  /** A view of a ball about its pivot, such as a globe: the ball's radius,
   *  in world units. A flight (`move: fly`) pans over it. */
  readonly ball?: number;
}

/** A named set of meshes: what a slide names to show a part of the scene. */
export interface Piece {
  readonly name: string;
  readonly meshes: ReadonlySet<Mesh>;
  /** `false` for a piece that shows only where a slide names it, such as a
   *  mark on another piece: `art: all` leaves it out. */
  readonly inAll: boolean;
}

export interface Scene {
  /** Width and height, in slide px. */
  readonly slide: readonly [number, number];
  readonly meshes: readonly Mesh[];
  readonly groups: readonly Group[];
  readonly views: readonly View[];
  readonly pieces: readonly Piece[];
}

/** Which way the camera looks (`viewProjection` in renderer.ts), in
 *  degrees. The world turns about the z axis through the view's pivot, then
 *  tilts about the slide's horizontal axis through it. */
export interface CameraAngles {
  /** Toward the viewer: the bottom of the slide comes nearer. */
  readonly tilt: number;
  /** Clockwise on the slide, before the tilt. At 90, the world's +x (3
   *  o'clock, on a watch) is at the bottom, nearest when the camera tilts. */
  readonly turn: number;
  /** A reader's turn of an article's figure, after the tilt, in the view's
   *  own axes (orbit.ts). None: the camera's tilt and turn alone. */
  readonly orbit?: Orbit;
}

/** Where the camera is: a view and its angles. A frame has one, and so does
 *  a stage's state at rest. */
export interface CameraPose extends CameraAngles {
  /** Or an eased mix of two views. */
  readonly view: View;
}

/** A plane of the world: a point on it, and the world vectors of its unit
 *  steps along u and v. */
export interface Plane {
  readonly origin: Vec3;
  readonly u: Vec3;
  readonly v: Vec3;
}

/** A 2D affine map, as SVG's `matrix(a, b, c, d, e, f)`: (u, v) goes to
 *  (a u + c v + e, b u + d v + f). */
export type Affine2 = readonly [number, number, number, number, number, number];

/** What the renderer takes for each frame. */
export interface Frame extends CameraPose {
  /** The world matrix of each group that a drawn mesh has: 4 x 4,
   *  column-major, affine. The renderer does not compose `Group.parent`. */
  readonly groupMatrices: ReadonlyMap<Group, Float32Array>;
  /** A fade: these meshes stay (default: none). */
  readonly keep?: ReadonlySet<Mesh>;
  /** The opacity of all other meshes, 0 to 1 (default 1). */
  readonly rest?: number;
  /** Only these meshes (and those in `keep`) show at `rest` and above, and no
   *  other mesh is drawn: the meshes that fade in or out. Default: every
   *  mesh. */
  readonly fade?: ReadonlySet<Mesh>;
  /** Device px, whole numbers. */
  readonly size: readonly [number, number];
  /** The part of the slide that the frame draws, in slide px: it fills
   *  `size` (an article figure draws only its crop). Default: the whole
   *  slide. */
  readonly crop?: SlideRect;
  /** Draw these meshes with other inks: each ink that `inks` has goes to its
   *  value (a flash: `FLASH_INKS`). Default: every mesh in its own inks. */
  readonly recolour?: Recolour;
  /** Dimmed meshes: the weight of each one's own colours, 0 to 1, against
   *  the paper. Each face and line colour is `weight x colour + (1 - weight)
   *  x paper`, so a dimmed part looks as it would at that opacity over the
   *  paper, but it still hides what is under it. Default: none. */
  readonly dim?: ReadonlyMap<Mesh, number>;
}

/** A rectangle on the slide, in slide px from its top left. */
export interface SlideRect {
  readonly left: number;
  readonly top: number;
  readonly width: number;
  readonly height: number;
}

export interface Recolour {
  readonly meshes: ReadonlySet<Mesh>;
  readonly inks: ReadonlyMap<Ink, Ink>;
}

const HEX = /^#[0-9a-fA-F]{6}$/;

/** A `#rrggbb` colour as red, green and blue, 0 to 1. */
export function hexRgb(hex: string): Vec3 {
  check(HEX.test(hex), `${hex} is not a #rrggbb colour`);
  const value = parseInt(hex.slice(1), 16);
  return [
    ((value >> 16) & 255) / 255,
    ((value >> 8) & 255) / 255,
    (value & 255) / 255,
  ];
}

/** A colour of three channels, 0 to 1, as `#rrggbb`: each rounded to 8
 *  bits, after clamping. */
export function rgbHex(rgb: Vec3): string {
  return `#${rgb
    .map((channel) =>
      Math.round(clamp(channel) * 255)
        .toString(16)
        .padStart(2, "0"),
    )
    .join("")}`;
}

/** A holdout is flat (one height), has faces, has no fill and no lines, and
 *  is not dynamic: the renderer draws it in the paper's colour, and takes its
 *  exact depth from the plane of its own faces. */
function checkHoldout(mesh: Mesh): void {
  check(
    mesh.fill === null &&
      mesh.lines.length === 0 &&
      mesh.silhouetteEdges.length === 0,
    `${mesh.name}: a holdout has no fill and no lines`,
  );
  check(!mesh.dynamic, `${mesh.name}: a holdout is not dynamic`);
  const { triangles } = mesh;
  check(triangles.length > 0, `${mesh.name}: a holdout has no faces`);
  const height = triangles[2];
  for (let index = 2; index < triangles.length; index += 3) {
    check(triangles[index] === height, `${mesh.name}: a holdout is not flat`);
  }
}

function checkOpacity(opacity: number, what: string): void {
  check(
    opacity >= 0 && opacity <= 1,
    `${what}: opacity ${String(opacity)} is outside 0..1`,
  );
}

const ALL_INKS: ReadonlySet<Ink> = new Set(Object.values(INKS));

export function checkInk(ink: Ink, what: string): void {
  check(ALL_INKS.has(ink), `${what}: the ink ${ink.name} is not one of INKS`);
}

function checkStyle(style: LineStyle, what: string): void {
  checkInk(style.ink, what);
  checkOpacity(style.opacity, what);
  check(
    Number.isFinite(style.width) && style.width > 0,
    `${what}: line width ${String(style.width)}`,
  );
}

/** Throw unless the geometry is what the renderer can draw. */
export function checkGeometry(geometry: MeshGeometry, what: string): void {
  check(
    geometry.triangles.length % 9 === 0,
    `${what}: ${String(geometry.triangles.length)} triangle values is not whole triangles`,
  );
  checkFinite(geometry.triangles, `${what}'s triangles`);
  for (const line of geometry.lines) {
    check(
      line.points.length >= (line.closed ? 3 : 2),
      `${what}: a line of ${String(line.points.length)} points`,
    );
    for (const point of line.points) checkFinite(point, `${what}'s line`);
    checkStyle(line.style, what);
  }
  for (const edge of geometry.silhouetteEdges) {
    for (const vector of [edge.start, edge.end]) {
      checkFinite(vector, `${what}'s silhouette edge`);
    }
    for (const normal of [edge.normalBefore, edge.normalAfter]) {
      checkFinite(normal, `${what}'s silhouette normal`);
      check(Math.hypot(...normal) > 0, `${what}: a zero silhouette normal`);
    }
    checkStyle(edge.style, what);
  }
}

/** Throw unless `plan` has closed outlines of finite points, at a finite
 *  height. */
export function checkPlan(plan: Plan, what: string): void {
  checkFinite([plan.height], `${what}'s plan height`);
  check(plan.outlines.length > 0, `${what}: a plan with no outline`);
  for (const outline of plan.outlines) {
    check(
      outline.length >= 3,
      `${what}: a plan outline of ${String(outline.length)} points`,
    );
    for (const point of outline) checkFinite(point, `${what}'s plan`);
  }
}

/** Throw unless the scene is what the renderer assumes. */
export function checkScene(scene: Scene): void {
  const [width, height] = scene.slide;
  check(width > 0 && height > 0, "the slide has no area");
  checkFinite(scene.slide, "the slide");
  const groups = new Set(scene.groups);
  check(groups.size === scene.groups.length, "a group is listed twice");
  for (const group of scene.groups) {
    check(
      group.parent === null || groups.has(group.parent),
      `${group.name}'s parent is not in the scene`,
    );
  }
  const meshes = new Set(scene.meshes);
  check(meshes.size === scene.meshes.length, "a mesh is listed twice");
  for (const mesh of scene.meshes) {
    check(
      mesh.group === null || groups.has(mesh.group),
      `${mesh.name}'s group is not in the scene`,
    );
    if (mesh.fill) {
      checkInk(mesh.fill.ink, mesh.name);
      checkOpacity(mesh.fill.opacity, mesh.name);
    }
    if (mesh.holdout) checkHoldout(mesh);
    if (mesh.scales) {
      const [from, to] = mesh.scales;
      checkFinite([from], `${mesh.name}'s scales`);
      check(
        from >= 0 && to > from,
        `${mesh.name}'s scales ${String(from)} to ${String(to)} are empty`,
      );
    }
    checkFinite([mesh.lineOrder], `${mesh.name}'s line order`);
    checkGeometry(mesh, mesh.name);
    if (mesh.plan) checkPlan(mesh.plan, mesh.name);
  }
  // slides name the views and the pieces
  for (const [kind, named] of [
    ["view", scene.views],
    ["piece", scene.pieces],
  ] as const) {
    const names = new Set(named.map((item) => item.name));
    check(names.size === named.length, `two ${kind}s have one name`);
  }
  for (const view of scene.views) {
    checkFinite([view.scale, ...view.shift, ...view.pivot], view.name);
    check(view.scale > 0, `${view.name}: scale ${String(view.scale)}`);
    if (view.angles) {
      checkFinite(
        [view.angles.tilt, view.angles.turn],
        `${view.name}'s angles`,
      );
    }
    if (view.ball !== undefined) {
      checkFinite([view.ball], `${view.name}'s ball`);
      check(view.ball > 0, `${view.name}: ball ${String(view.ball)}`);
    }
  }
  for (const piece of scene.pieces) {
    for (const mesh of piece.meshes) {
      check(
        meshes.has(mesh),
        `${piece.name}: ${mesh.name} is not in the scene`,
      );
    }
  }
}

/** Throw unless each colour of the palette is `#rrggbb`. */
export function checkPalette(palette: Palette): void {
  for (const ink of ALL_INKS) hexRgb(palette[ink.name]);
}
