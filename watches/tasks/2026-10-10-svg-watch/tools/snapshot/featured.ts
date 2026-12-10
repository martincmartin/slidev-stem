// A figure of the article as an animated SVG: a part's featured image on the
// blog, which moves on the home page with no WebGL and no script
// (../docs/article.md, "The featured image"). The watch's own model draws it,
// through webgl/svg.ts, so the SVG and the live figure cannot drift apart.
//
//   node wordpress/featured.ts OUT.svg
//
// writes the first figure of Part 1 (the cover, click 0).

import { execFile } from "node:child_process";
import { writeFile } from "node:fs/promises";
import { promisify } from "node:util";
import { parseArgs } from "node:util";
import { check, isRecord } from "../webgl/checked.ts";
import { INKS } from "../webgl/scene.ts";
import type { InkName, MeshGeometry, Mesh, Palette } from "../webgl/scene.ts";
import { sceneSvg } from "../webgl/svg.ts";
import type { SvgFrame, SvgPicture } from "../webgl/svg.ts";
import { makeArt } from "../watch/art.ts";
import { figureState, pictureBox } from "../watch/article.ts";
import { deckSlides, TALK } from "../watch/deck.ts";
import { balanceAngle } from "../watch/design.ts";
import type { Watch } from "../watch/generate.ts";
import { Motion } from "../watch/model.ts";
import { INK_VARIABLES } from "../watch/palette.ts";
import { stageState } from "../watch/state.ts";
import { stillMoment, stillSpringPose } from "../watch/stills.ts";

/** The picture of the figure of the slide with `frontmatter` at `clicks`,
 *  as its live figure shows it, from the moment of its still (the post's PNG
 *  until the deck draws it), for one period of the balance; or why an SVG
 *  cannot show it: only a figure that faces the reader, undimmed, with the
 *  watch running freely, can be one. */
export function figurePicture(
  watch: Watch,
  frontmatter: Record<string, unknown>,
  clicks: number,
  palette: Palette,
): SvgPicture | { readonly reason: string } {
  const state = figureState(frontmatter, clicks);
  if (state === undefined) return { reason: "it shows no watch" };
  const stage = stageState(watch, state);
  if (stage.tilt !== 0 || stage.turn !== 0) {
    return { reason: "it is not face-on" };
  }
  if (stage.dim !== undefined) return { reason: "it dims a part" };
  if (state.escapeHand) return { reason: "it shows the escape wheel's hand" };
  const box = pictureBox(watch, frontmatter, clicks);
  if (box === null) return { reason: "it has no picture box" };
  const { timing } = watch.design;
  const still = stillMoment(timing, state);
  if (Math.abs(still.swing - balanceAngle(timing, still.time)) > 1e-9) {
    return { reason: "its balance does not run freely" };
  }
  const motion = new Motion(watch);
  const frameAt = (seconds: number): SvgFrame => {
    const time = still.time + seconds;
    const swing = balanceAngle(timing, time);
    const beats = motion.beats(time);
    const spring = stillSpringPose(state, motion.barrelAngle(beats));
    const geometries = new Map<Mesh, MeshGeometry>([
      [watch.spring, motion.springGeometry(swing)],
      [watch.mainspring, motion.mainspringGeometry(spring)],
    ]);
    return {
      groupMatrices: motion.matrices(time, swing, beats, spring.arbor),
      geometries,
    };
  };
  return {
    scene: watch.scene,
    meshes: stage.shown,
    view: stage.view,
    crop: {
      left: box.left,
      top: box.top,
      width: box.right - box.left,
      height: box.bottom - box.top,
    },
    palette,
    period: timing.period,
    frameAt,
  };
}

/** The reference palette, Ledger, as the scripts that write files take it
 *  (art/reference_palette.py): `json` is its `--json` output. */
export function paletteOf(json: unknown): Palette {
  check(isRecord(json), "the palette is not an object");
  const entries = Object.values(INKS).map(({ name }): [InkName, string] => {
    const role = INK_VARIABLES[name].replace(/^--palette-/, "");
    const value = json[role];
    check(
      typeof value === "string" && /^#[0-9A-Fa-f]{6}$/.test(value),
      `the palette's ${role} is not #RRGGBB`,
    );
    return [name, value];
  });
  return Object.fromEntries(entries) as Record<InkName, string>;
}

/** Ledger, from art/reference_palette.py. */
export async function referencePalette(): Promise<Palette> {
  const { stdout } = await promisify(execFile)(
    "uv",
    ["run", "art/reference_palette.py", "--json"],
    { cwd: TALK },
  );
  return paletteOf(JSON.parse(stdout));
}

/** The frontmatter of the slide whose figure starts Part 1: the cover. */
export async function coverFrontmatter(): Promise<Record<string, unknown>> {
  const cover = (await deckSlides()).find(
    (slide) => slide.frontmatter["layout"] === "cover",
  );
  check(cover !== undefined, "no slide has the cover layout");
  return cover.frontmatter;
}

/** What an SVG on the site must not hold. Opened by itself, as a page, an
 *  SVG runs on the site's origin, so it must hold no script and nothing
 *  that loads or links to another file: the reason that WordPress refuses
 *  SVG uploads. */
const UNSAFE: readonly [RegExp, string][] = [
  [/<script/i, "a script"],
  [/\son[a-z]+\s*=/i, "an event handler"],
  [/<foreignObject/i, "a foreignObject"],
  [/href\s*=/i, "a link"],
  [/url\(/i, "a url()"],
  [/@import/i, "an @import"],
  [/<!ENTITY|<!DOCTYPE/i, "a DOCTYPE or an entity"],
];

/** Throws if `svg` holds anything of UNSAFE. */
export function checkSafe(svg: string): void {
  for (const [pattern, what] of UNSAFE) {
    check(!pattern.test(svg), `the SVG holds ${what}`);
  }
}

/** The figure as an SVG file, checked (`checkSafe`), or why it cannot be
 *  one (`figurePicture`). */
export function figureSvg(
  watch: Watch,
  frontmatter: Record<string, unknown>,
  clicks: number,
  palette: Palette,
): string | { readonly reason: string } {
  const picture = figurePicture(watch, frontmatter, clicks, palette);
  if ("reason" in picture) return picture;
  const svg = sceneSvg(picture);
  checkSafe(svg);
  return svg;
}

/** The cover's figure as an SVG file. */
export async function coverSvg(): Promise<string> {
  const [frontmatter, palette] = await Promise.all([
    coverFrontmatter(),
    referencePalette(),
  ]);
  const svg = figureSvg(makeArt(null).art, frontmatter, 0, palette);
  if (typeof svg !== "string") {
    throw new Error(`the cover cannot be an SVG: ${svg.reason}`);
  }
  return svg;
}

if (import.meta.main) {
  const { positionals } = parseArgs({ allowPositionals: true });
  const [out] = positionals;
  if (positionals.length !== 1 || out === undefined) {
    console.error("usage: node wordpress/featured.ts OUT.svg");
    process.exitCode = 2;
  } else {
    const svg = await coverSvg();
    await writeFile(out, svg);
    console.log(`${out}: ${String(Buffer.byteLength(svg))} bytes`);
  }
}
