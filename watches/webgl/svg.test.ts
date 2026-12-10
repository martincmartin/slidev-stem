import assert from "node:assert/strict";
import { test } from "node:test";
import {
  extrude,
  polygonRing,
  ribbon,
  ribbonGeometry,
  smoothRing,
  transformMesh,
} from "./mesh.ts";
import type { Point2 } from "./mesh.ts";
import { INKS } from "./scene.ts";
import type { Group, LineStyle, Mesh, Palette, Scene, View } from "./scene.ts";
import { radians, turnAt } from "./math.ts";
import { keptSamples } from "./polygon.ts";
import { sceneSvg } from "./svg.ts";
import type { SvgFrame, SvgPicture } from "./svg.ts";

const STYLE: LineStyle = { ink: INKS.subject, opacity: 1, width: 2 };
const VIEW: View = { name: "plan", scale: 1, shift: [0, 0], pivot: [0, 0, 0] };
const PALETTE: Palette = {
  paper: "#FAF7F0",
  subject: "#143C6B",
  subjectWash: "#D3DCE3",
  muted: "#736A60",
  mutedWash: "#E2DED6",
  ink: "#2A2520",
  second: "#B5601E",
  secondWash: "#ECD8C4",
  waterWash: "#7087A0",
  jewel: "#5D1429",
  jewelWash: "#D5BBBE",
};

function square(
  name: string,
  [x, y]: Point2,
  size: number,
  [bottom, top]: [number, number],
  group: Group | null = null,
): Mesh {
  return extrude(
    [
      polygonRing(
        [
          [x, y],
          [x + size, y],
          [x + size, y + size],
          [x, y + size],
        ],
        STYLE,
      ),
    ],
    bottom,
    top,
    { name, part: name, group, fill: { ink: INKS.subjectWash, opacity: 1 } },
  );
}

function picture(
  meshes: Mesh[],
  frameAt: (seconds: number) => SvgFrame = () => ({
    groupMatrices: new Map(),
    geometries: new Map(),
  }),
  groups: Group[] = [],
): SvgPicture {
  const scene: Scene = {
    slide: [200, 100],
    meshes,
    groups,
    views: [VIEW],
    pieces: [],
  };
  return {
    scene,
    meshes: new Set(meshes),
    view: VIEW,
    crop: { left: 0, top: 0, width: 200, height: 100 },
    palette: PALETTE,
    period: 2,
    frameAt,
  };
}

/** The elements of `svg` that draw: a fill or a line, in order. */
function drawn(svg: string): string[] {
  const classes = new Map(
    [...svg.matchAll(/\.(c\d+)\{([^}]*)\}/g)].map((match) => [
      match[1] ?? "",
      match[2] ?? "",
    ]),
  );
  return [...svg.matchAll(/<path class="(c\d+)"/g)].map((match) =>
    (classes.get(match[1] ?? "") ?? "").startsWith("fill:none")
      ? "line"
      : "fill",
  );
}

test("a flat part is one fill and one line: its bottom is under its top", () => {
  const svg = sceneSvg(picture([square("one", [10, 10], 20, [0, 3])]));
  assert.deepEqual(drawn(svg), ["fill", "line"]);
  assert.match(svg, /viewBox="0 0 200 100"/);
  assert.match(svg, /d="M10 10l20 0 0 20 -20 0z"/);
});

test("parts are drawn from low to high, each line after its face", () => {
  const low = square("low", [10, 10], 20, [0, 1]);
  const high = square("high", [20, 20], 20, [2, 3]);
  // the scene's order is high first: the heights decide
  const svg = sceneSvg(picture([high, low]));
  assert.deepEqual(drawn(svg), ["fill", "line", "fill", "line"]);
  const first = svg.indexOf("M10 10");
  const second = svg.indexOf("M20 20");
  assert.ok(first >= 0 && second > first);
});

test("a face hides a line only if it is more than the tolerance above it", () => {
  // the higher face is 0.125 above the lower one's lines: within the
  // renderer's tolerance, so both lines come after both faces
  const low = square("low", [10, 10], 20, [0, 1]);
  const high = square("high", [20, 20], 20, [0.5, 1.125]);
  assert.deepEqual(drawn(sceneSvg(picture([low, high]))), [
    "fill",
    "fill",
    "line",
    "line",
  ]);
});

test("at another scale, the tolerance is still in the scene's heights", () => {
  // the renderer's depth has no view scale: 0.125 is within the tolerance
  // at any scale, so both lines still come after both faces
  const low = square("low", [10, 10], 20, [0, 1]);
  const high = square("high", [20, 20], 20, [0.5, 1.125]);
  const view: View = { ...VIEW, scale: 4 };
  assert.deepEqual(drawn(sceneSvg({ ...picture([low, high]), view })), [
    "fill",
    "fill",
    "line",
    "line",
  ]);
});

test("a slow wheel's turn a loop is written to the digits that keep it", () => {
  // the hour wheel: 1/60 degree a loop; at 2 decimals, "0.02", 20% fast
  const wheel: Group = { name: "wheel", parent: null };
  const svg = sceneSvg(
    picture(
      [square("tooth", [0, -5], 100, [0, 1], wheel)],
      (seconds) => ({
        groupMatrices: new Map([[wheel, turnAt(100, 50, seconds / 120)]]),
        geometries: new Map(),
      }),
      [wheel],
    ),
  );
  const values = /accumulate="sum" values="([^"]*)"/.exec(svg)?.[1] ?? "";
  const last = Number(values.split(";").at(-1));
  // a day of loops moves the tooth's far corner less than 0.1 px
  const drift = radians(Math.abs(last - 1 / 60)) * 101 * 43_200;
  assert.ok(drift <= 0.1, `${String(drift)} px from ${values}`);
});

test("a wheel turns by the same angle each loop: SMIL adds the loops", () => {
  const wheel: Group = { name: "wheel", parent: null };
  const svg = sceneSvg(
    picture(
      [square("tooth", [10, -5], 20, [0, 1], wheel)],
      (seconds) => ({
        groupMatrices: new Map([[wheel, turnAt(100, 50, 15 * seconds)]]),
        geometries: new Map(),
      }),
      [wheel],
    ),
  );
  assert.match(svg, /<g transform="translate\(100 50\)"><animateTransform/);
  assert.match(svg, /accumulate="sum" values="0;30" keyTimes="0;1"/);
});

test("a balance that swings back has keyframes and adds nothing", () => {
  const balance: Group = { name: "balance", parent: null };
  const svg = sceneSvg(
    picture(
      [square("rim", [10, -5], 20, [0, 1], balance)],
      (seconds) => ({
        groupMatrices: new Map([
          [balance, turnAt(0, 0, 90 * Math.cos(Math.PI * seconds))],
        ]),
        geometries: new Map(),
      }),
      [balance],
    ),
  );
  assert.match(svg, /<g transform="rotate\(90\)"><animateTransform/);
  assert.doesNotMatch(svg, /accumulate/);
  const values = /values="([^"]*)"/.exec(svg)?.[1]?.split(";") ?? [];
  assert.ok(values.length > 10, `${String(values.length)} keyframes`);
  assert.equal(values.at(-1), "0");
});

test("a group that scales, or moves its centre, cannot be drawn", () => {
  const part: Group = { name: "part", parent: null };
  const scaled = Float32Array.from([
    2, 0, 0, 0, 0, 2, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1,
  ]);
  assert.throws(
    () =>
      sceneSvg(
        picture(
          [square("part", [0, 0], 10, [0, 1], part)],
          () => ({
            groupMatrices: new Map([[part, scaled]]),
            geometries: new Map(),
          }),
          [part],
        ),
      ),
    /not a turn on the slide/,
  );
  assert.throws(
    () =>
      sceneSvg(
        picture(
          [square("part", [0, 0], 10, [0, 1], part)],
          (seconds) => ({
            groupMatrices: new Map([[part, turnAt(seconds, 0, 0)]]),
            geometries: new Map(),
          }),
          [part],
        ),
      ),
    /does not turn about one point/,
  );
});

/** An open arc of radius `radius` from 0 to `sweep` degrees. */
function arc(radius: number, sweep: number): Point2[] {
  return Array.from({ length: 60 }, (_, index): Point2 => {
    const angle = radians((index / 59) * sweep);
    return [radius * Math.cos(angle), radius * Math.sin(angle)];
  });
}

test("a dynamic line that changes morphs; one that does not is still", () => {
  const spring = {
    ...ribbon(smoothRing(arc(30, 270), STYLE, false), 0, 1, {
      name: "spring",
      part: "spring",
      group: null,
      fill: { ink: INKS.subjectWash, opacity: 1 },
      dynamic: true,
    }),
  };
  const moving = sceneSvg(
    picture([spring], (seconds) => ({
      groupMatrices: new Map(),
      geometries: new Map([
        [
          spring,
          ribbonGeometry(
            smoothRing(
              arc(30 + 5 * Math.sin(Math.PI * seconds), 270),
              STYLE,
              false,
            ),
            0,
            1,
          ),
        ],
      ]),
    })),
  );
  assert.match(moving, /<animate attributeName="d" values="M30 0c/);
  const still = sceneSvg(
    picture([spring], () => ({
      groupMatrices: new Map(),
      geometries: new Map([
        [spring, ribbonGeometry(smoothRing(arc(30, 270), STYLE, false), 0, 1)],
      ]),
    })),
  );
  assert.doesNotMatch(still, /<animate/);
  assert.deepEqual(drawn(still), ["line"]);
});

/** `mesh` tipped `degrees` about the x axis: at 90, on its side. */
function tipped(mesh: Mesh, degrees = 90): Mesh {
  const angle = radians(degrees);
  const [cosine, sine] = [Math.cos(angle), Math.sin(angle)];
  return transformMesh(
    mesh,
    Float32Array.from([
      1,
      0,
      0,
      0,
      0,
      cosine,
      sine,
      0,
      0,
      -sine,
      cosine,
      0,
      0,
      0,
      0,
      1,
    ]),
  );
}

test("a cylinder on its side is its outline from above, under its lines", () => {
  const circle = Array.from({ length: 48 }, (_, index): Point2 => {
    const angle = (index / 48) * 2 * Math.PI;
    return [50 + 5 * Math.cos(angle), 5 * Math.sin(angle)];
  });
  const crown = tipped(
    extrude([smoothRing(circle, STYLE)], -60, -40, {
      name: "crown",
      part: "crown",
      group: null,
      fill: { ink: INKS.mutedWash, opacity: 1 },
    }),
  );
  const svg = sceneSvg(picture([crown]));
  // one face, then its two end circles (now segments) and its two
  // silhouette edges
  assert.deepEqual(drawn(svg), ["fill", "line", "line", "line", "line"]);
});

test("a solid on its side that is not convex from above is refused", () => {
  // a C that opens sideways: a sight line from above crosses both its arms
  const channel = tipped(
    extrude(
      [
        polygonRing(
          [
            [0, 0],
            [30, 0],
            [30, 5],
            [5, 5],
            [5, 15],
            [30, 15],
            [30, 20],
            [0, 20],
          ],
          STYLE,
        ),
      ],
      -60,
      -40,
      {
        name: "channel",
        part: "channel",
        group: null,
        fill: { ink: INKS.mutedWash, opacity: 1 },
      },
    ),
    60,
  );
  assert.throws(() => sceneSvg(picture([channel])), /not a convex solid/);
});

test("keptSamples keeps the ends of a straight run, and its corners", () => {
  const straight = [0, 1, 2, 3, 4];
  const corner = [0, 1, 2, 1, 0];
  const error =
    (values: number[]) =>
    (index: number, from: number, to: number): number => {
      const share = (index - from) / (to - from);
      const [first, last] = [values[from] ?? 0, values[to] ?? 0];
      return Math.abs(first + (last - first) * share - (values[index] ?? 0));
    };
  assert.deepEqual(keptSamples(5, error(straight), 0.01), [0, 4]);
  assert.deepEqual(keptSamples(5, error(corner), 0.01), [0, 2, 4]);
  // a pinned sample stays, and the runs on its two sides are thinned apart
  assert.deepEqual(keptSamples(5, error(straight), 0.01, [1]), [0, 1, 4]);
  assert.throws(() => keptSamples(5, error(straight), 0.01, [5]), /pinned/);
});
