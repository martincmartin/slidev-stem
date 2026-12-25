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
import { paletteCss } from "../addons/article/talk.ts";
import { check, isRecord } from "../webgl/checked.ts";
import { INKS, checkPalette } from "../webgl/scene.ts";
import type { InkName, Palette } from "../webgl/scene.ts";
import { sceneSvg } from "../webgl/svg.ts";
import type { SvgFrame, SvgPicture } from "../webgl/svg.ts";
import { makeArt } from "../watch/art.ts";
import { figureState, pictureBox } from "../watch/article.ts";
import { deckSlides, TALK } from "../watch/deck.ts";
import { balanceAngle } from "../watch/design.ts";
import type { Watch } from "../watch/generate.ts";
import { Motion } from "../watch/model.ts";
import { INK_VARIABLES, ROLE_PREFIX } from "../watch/palette.ts";
import { stageState } from "../watch/state.ts";
import type { WatchState } from "../watch/state.ts";
import { stillFrame, stillMoment } from "../watch/stills.ts";
import type { StageState } from "../webgl/timeline.ts";

/** A figure's picture as an SVG, with what a check against the live figure
 *  needs: the mechanism's time at the picture's start, and its stage. */
export interface FeaturedPicture extends SvgPicture {
  /** s: the moment of the figure's still, where the loop starts. */
  readonly start: number;
  readonly stage: StageState;
}

/** What a figure's state must be for its watch to run freely, as
 *  `stillFrame` poses it at each moment, each with why not. The other
 *  fields of `WatchState` are steps into a click (`flash`, `afterFlash`,
 *  `later`, `cut`, `goLater`, `linger`, `wind`, `move`) or what shows and
 *  from where, which `figurePicture` checks itself. A new field that moves
 *  the mechanism needs its line here. */
const RUNS_FREELY: readonly [(state: WatchState) => boolean, string][] = [
  [(state) => !state.settled, "its balance is settled"],
  [(state) => state.spin === null, "its train spins freely"],
  [(state) => state.mainspring === null, "it shows a stage of the mainspring"],
  [(state) => state.rocks === null, "its fork rocks by hand"],
  [(state) => state.slow === null, "it is in slow motion"],
  [(state) => state.lapse === 1, "it is a time-lapse"],
  [(state) => !state.escapeHand, "it shows the escape wheel's hand"],
];

/** The picture of the figure of the slide with `frontmatter` at `clicks`,
 *  as its live figure shows it, from the moment of its still (the post's PNG
 *  until the deck draws it), for one period of the balance; or why an SVG
 *  cannot show it: only a figure that faces the reader, undimmed, with the
 *  watch running freely (RUNS_FREELY), can be one. */
export function figurePicture(
  watch: Watch,
  frontmatter: Record<string, unknown>,
  clicks: number,
  palette: Palette,
): FeaturedPicture | { readonly reason: string } {
  const state = figureState(frontmatter, clicks);
  if (state === undefined) return { reason: "it shows no watch" };
  const stage = stageState(watch, state);
  if (stage.tilt !== 0 || stage.turn !== 0) {
    return { reason: "it is not face-on" };
  }
  if (stage.dim !== undefined) return { reason: "it dims a part" };
  const stopped = RUNS_FREELY.find(([runs]) => !runs(state));
  if (stopped) return { reason: stopped[1] };
  const box = pictureBox(watch, frontmatter, clicks);
  if (box === null) return { reason: "it has no picture box" };
  const { timing } = watch.design;
  const start = stillMoment(timing, state).time;
  const motion = new Motion(watch);
  const frameAt = (seconds: number): SvgFrame => {
    const time = start + seconds;
    return stillFrame(watch, motion, state, time, balanceAngle(timing, time));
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
    start,
    stage,
  };
}

/** A palette as the scripts that write files work it out
 *  (art/reference_palette.py): `json` is its `--json` output. */
export function paletteOf(json: unknown): Palette {
  check(isRecord(json), "the palette is not an object");
  const entries = Object.values(INKS).map(({ name }): [InkName, string] => {
    const value = json[INK_VARIABLES[name].slice(ROLE_PREFIX.length)];
    check(typeof value === "string", `the palette has no ${name}`);
    return [name, value];
  });
  const palette = Object.fromEntries(entries) as Record<InkName, string>;
  checkPalette(palette);
  return palette;
}

/** The palette that the talk loads, as the post's colours are
 *  (`paletteCss`): an SVG in an `<img>` has no `var()` to repaint it. */
export async function talkPalette(): Promise<Palette> {
  const css = await paletteCss(TALK);
  const { stdout } = await promisify(execFile)(
    "uv",
    ["run", "art/reference_palette.py", "--json", "--css", css],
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

/** The elements and attributes that `sceneSvg` writes, and the only ones
 *  an SVG on the site may hold. Opened by itself, as a page, an SVG runs on
 *  the site's origin, so it must hold no script and nothing that loads or
 *  links to another file: the reason that WordPress refuses SVG uploads. So
 *  no other element (a script, a link, a `set`), no other attribute (an
 *  event handler, an `href`), an animation of `transform` and `d` only, and
 *  nothing of UNSAFE, in the text or the style. */
const ELEMENTS: ReadonlySet<string> = new Set([
  "svg",
  "style",
  "rect",
  "g",
  "path",
  "animate",
  "animateTransform",
]);
const ATTRIBUTES: ReadonlySet<string> = new Set([
  "xmlns",
  "viewBox",
  "width",
  "height",
  "x",
  "y",
  "fill",
  "class",
  "d",
  "transform",
  "attributeName",
  "type",
  "additive",
  "accumulate",
  "values",
  "keyTimes",
  "dur",
  "repeatCount",
]);
const ANIMATED: ReadonlySet<string> = new Set(["transform", "d"]);
const UNSAFE: readonly [RegExp, string][] = [
  [/<[!?]/, "a DOCTYPE, an entity, a comment or a processing instruction"],
  [/javascript:/i, "a javascript: address"],
  [/url\(/i, "a url()"],
  [/@import/i, "an @import"],
];

/** Throws unless `svg` holds only ELEMENTS, ATTRIBUTES and ANIMATED, and
 *  nothing of UNSAFE. */
export function checkSafe(svg: string): void {
  for (const [, name = "", attributes = ""] of svg.matchAll(
    /<([^\s/>!?]+)([^>]*)>/g,
  )) {
    check(ELEMENTS.has(name), `the SVG holds a ${name} element`);
    const rest = attributes.replace(
      /\s([^\s=/>]+)="([^"]*)"/g,
      (_, attribute: string, value: string) => {
        check(
          ATTRIBUTES.has(attribute),
          `the SVG holds a ${attribute} attribute`,
        );
        check(
          attribute !== "attributeName" || ANIMATED.has(value),
          `the SVG holds an animation of ${value}`,
        );
        return "";
      },
    );
    check(/^\s*\/?$/.test(rest), `the SVG holds a ${name} that it cannot read`);
  }
  for (const [pattern, what] of UNSAFE) {
    check(!pattern.test(svg), `the SVG holds ${what}`);
  }
}

/** The picture as an SVG file, checked (`checkSafe`). */
export function safeSvg(picture: SvgPicture): string {
  const svg = sceneSvg(picture);
  checkSafe(svg);
  return svg;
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
  return "reason" in picture ? picture : safeSvg(picture);
}

/** The cover's figure, the first of Part 1, as a picture, and its watch. */
export async function coverPicture(): Promise<{
  readonly watch: Watch;
  readonly picture: FeaturedPicture;
}> {
  const [frontmatter, palette] = await Promise.all([
    coverFrontmatter(),
    talkPalette(),
  ]);
  const watch = makeArt(null).art;
  const picture = figurePicture(watch, frontmatter, 0, palette);
  if ("reason" in picture) {
    throw new Error(`the cover cannot be an SVG: ${picture.reason}`);
  }
  return { watch, picture };
}

if (import.meta.main) {
  const { positionals } = parseArgs({ allowPositionals: true });
  const [out] = positionals;
  if (positionals.length !== 1 || out === undefined) {
    console.error("usage: node wordpress/featured.ts OUT.svg");
    process.exitCode = 2;
  } else {
    const svg = safeSvg((await coverPicture()).picture);
    await writeFile(out, svg);
    console.log(`${out}: ${String(Buffer.byteLength(svg))} bytes`);
  }
}
