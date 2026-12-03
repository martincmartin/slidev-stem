// PNG frames of the escapement, close up, through a tick: to see how the
// escape wheel, the pallet fork and the impulse jewel touch, at any speed.
//
//     node art/escapement-frames.ts OUT_DIR [--window 0|1] [--frames N]
//          [--scale S] [--centre=X,Y] [--hz F]   # in watches/
//
// It draws the watch on the probe page (probe.ts) with a view of its own, at
// `--scale` times the cover's size (default 6), framed on the escape wheel,
// the fork and the jewel, with only their pieces; or centred on `--centre`
// (watch px from the watch's centre), to look at a stone. Write it with `=`:
// `--centre -10,-120` is refused, as its value starts with a "-". By default
// the frames are `--frames` moments (default
// 9), evenly through the period's tick window `--window` (default 0), from a
// little before it starts to a little after it ends. With `--hz`, they are the
// moments that a screen at that rate shows through the same span, at the
// talk's speed: what one sees at 1x. Each frame is OUT_DIR/frame-NN.png, and
// OUT_DIR/frames.json lists each one's time (s) and the balance's angle.

import { writeFile } from "node:fs/promises";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { DESIGN } from "../watch/design.ts";
import { viewAt } from "../watch/whole-watch.ts";
import { generate } from "../watch/generate.ts";
import { ESCAPEMENT } from "../watch/escapement.ts";
import type { Point2 } from "../webgl/mesh.ts";
import type { View } from "../webgl/scene.ts";
import { drawFrames, frame, withProbe } from "./probe.ts";
import type { ProbeOptions } from "../webgl/probe/probe.ts";

/** Watch px, from the watch's centre: the box that the view frames. */
const BOX = { left: -55, right: 85, top: -145, bottom: -70 };
/** The pieces that the frames show: the Escapement slide's, less the
 *  balance's spring, and the banking pins. The rest of the watch is not
 *  drawn. */
const PIECES = [
  "escape wheel",
  "escape arbor",
  "pallet fork",
  "banking pins",
  "impulse jewel",
  "roller",
  "balance wheel",
  "balance staff",
];
/** s: how far the frames reach outside the window, at each end. */
const MARGIN = 0.004;

const USAGE =
  "usage: node art/escapement-frames.ts OUT_DIR [--window 0|1] [--frames N] [--scale S] [--centre=X,Y] [--hz F]";

/** The moments of the frames, in s of mechanism time. */
function frameTimes(
  window: number,
  frames: number,
  hz: number | null,
): number[] {
  const tick = ESCAPEMENT.ticks[window];
  if (tick === undefined) throw new Error(`no tick window ${String(window)}`);
  const { period } = DESIGN.timing;
  const start = tick.start * period - MARGIN;
  const end = tick.end * period + MARGIN;
  if (hz !== null) {
    const count = Math.floor((end - start) * hz) + 1;
    return Array.from({ length: count }, (_, index) => start + index / hz);
  }
  return Array.from(
    { length: frames },
    (_, index) => start + ((end - start) * index) / Math.max(1, frames - 1),
  );
}

/** The close-up view, at `scale` times the cover's size, centred on
 *  `centre` (watch px from the watch's centre). */
function closeUp(
  scale: number,
  centre: Point2 = [(BOX.left + BOX.right) / 2, (BOX.top + BOX.bottom) / 2],
): View {
  const cover = generate().scene.views.find((view) => view.name === "cover");
  if (cover === undefined) throw new Error("no cover view");
  return viewAt(DESIGN, "escapement close-up", centre, cover.pivot[2], scale);
}

async function main(): Promise<void> {
  const { positionals, values } = parseArgs({
    allowPositionals: true,
    options: {
      window: { type: "string", default: "0" },
      frames: { type: "string", default: "9" },
      scale: { type: "string", default: "6" },
      hz: { type: "string" },
      centre: { type: "string" },
    },
  });
  const [out] = positionals;
  const window = Number(values.window);
  const frames = Number(values.frames);
  const scale = Number(values.scale);
  const hz = values.hz === undefined ? null : Number(values.hz);
  // each part a number: `Number("")` is 0, so refuse an empty part
  const centre = values.centre
    ?.split(",")
    .map((part) => (part.trim() === "" ? NaN : Number(part)));
  if (
    out === undefined ||
    positionals.length !== 1 ||
    ![0, 1].includes(window) ||
    !(Number.isInteger(frames) && frames >= 1) ||
    !(scale > 0) ||
    !(hz === null || hz > 0) ||
    !(
      centre === undefined ||
      (centre.length === 2 && centre.every((value) => Number.isFinite(value)))
    )
  ) {
    console.error(USAGE);
    process.exitCode = 2;
    return;
  }
  const view = closeUp(
    scale,
    centre === undefined ? undefined : [centre[0] ?? 0, centre[1] ?? 0],
  );
  const shots: Record<string, ProbeOptions> = {};
  const listed: { name: string; time: number; swing: number }[] = [];
  frameTimes(window, frames, hz).forEach((time, index) => {
    const name = `frame-${String(index).padStart(2, "0")}.png`;
    const shot = frame(view, 0, time, { only: PIECES, rest: 0 });
    shots[name] = shot;
    listed.push({ name, time, swing: shot.swing });
  });
  await withProbe((page) => drawFrames(page, shots, out));
  await writeFile(
    join(out, "frames.json"),
    `${JSON.stringify(listed, null, 2)}\n`,
  );
}

if (import.meta.main) await main();
