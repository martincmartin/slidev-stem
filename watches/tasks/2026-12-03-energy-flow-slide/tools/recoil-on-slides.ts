// How far the recoil moves the escape wheel's tooth tips and the escape
// hand's tip on the Escapement slide, in slide px: the escapement's tables
// (watch/escapement.json) and the slide's camera.
//
//     node tasks/2026-12-03-energy-flow-slide/tools/recoil-on-slides.ts   # in watches/
//
// Run it in a checkout of the commit that added this task: it imports the
// talk's code from watch/ and webgl/.

import { slidePoint } from "../../../webgl/renderer.ts";
import { slideFrontmatter } from "../../../watch/deck.ts";
import { DESIGN } from "../../../watch/design.ts";
import { ESCAPEMENT } from "../../../watch/escapement.ts";
import { generate } from "../../../watch/generate.ts";
import { stageState, watchState } from "../../../watch/state.ts";

const watch = generate();
const { escape, fourth } = DESIGN.train;
const recoil = Math.min(
  ...ESCAPEMENT.ticks.flatMap((tick) => tick.beats.map(([, beats]) => beats)),
);
const centre = DESIGN.watchCentre;

/** Slide px per watch px, at the plan's height `z`, on a slide at a click. */
async function scaleOn(title: string, click: number, z: number): Promise<number> {
  const frontmatter = await slideFrontmatter(title);
  const state = watchState(frontmatter, click);
  if (!state) throw new Error(`${title} shows no watch`);
  const pose = stageState(watch, state);
  const at = (x: number): [number, number] => {
    const [sx, sy] = slidePoint(pose, watch.scene.slide, [centre[0] + x, centre[1], z]);
    return [sx, sy];
  };
  const [x0, y0] = at(0);
  const [x1, y1] = at(100);
  return Math.hypot(x1 - x0, y1 - y0) / 100;
}

const escapeScale = await scaleOn("Escapement", 3, watch.escapementTops.escape);
const turn = (Math.abs(recoil * escape.step) * Math.PI) / 180;
console.log(`recoil: ${Math.abs(recoil * escape.step).toFixed(2)} degrees of the escape wheel, ${Math.abs(recoil * fourth.step).toFixed(2)} of the fourth wheel and the seconds hand`);
console.log(`Escapement slide: ${escapeScale.toFixed(2)} slide px a watch px`);
console.log(`  a tooth tip (r ${String(escape.outer)}): ${(escape.outer * turn * escapeScale).toFixed(2)} slide px`);
console.log(`  the escape hand's tip (r 40): ${(40 * turn * escapeScale).toFixed(2)} slide px`);
