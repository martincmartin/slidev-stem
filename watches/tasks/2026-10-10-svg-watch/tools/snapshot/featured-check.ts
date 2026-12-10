// The featured image (wordpress/featured.ts) against the live watch: at
// moments through its loop, the SVG, paused, in Chromium, Firefox and WebKit,
// against the renderer's frame of the same moment (the probe page,
// art/probe.ts), pixel by pixel (../docs/article.md, "The featured image").
//
//   node art/featured-check.ts OUT_DIR
//
// writes OUT_DIR/featured.svg, the frames, a side-by-side picture and a
// picture of the differences for each moment and engine, and report.json,
// and fails if a picture differs in more than LIMIT of its pixels.

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { parseArgs } from "node:util";
import type { Page } from "playwright-chromium";
import { makeArt } from "../watch/art.ts";
import { balanceAngle, windowMiddle } from "../watch/design.ts";
import { shownPieces, stageState } from "../watch/state.ts";
import { figureState } from "../watch/article.ts";
import { stillMoment } from "../watch/stills.ts";
import { sceneSvg } from "../webgl/svg.ts";
import { check } from "../webgl/checked.ts";
import {
  coverFrontmatter,
  figurePicture,
  referencePalette,
} from "../wordpress/featured.ts";
import { ENGINES, ORIGIN, openPage, withBrowser } from "./browser.ts";
import type { Engine } from "./browser.ts";
import { drawFrames, withProbe } from "./probe.ts";

/** Device px for each CSS px, as the probe draws. */
const SCALE = 2;
/** The moments, as shares of the loop, besides the middles of the two
 *  ticks: through the first loop. */
const SHARES = [0, 0.25, 0.5, 0.75];
/** Loops after the first in which a tick's middle is checked too: the
 *  wheels have turned on by whole loops (SMIL's `accumulate`). */
const LATER_LOOPS = [1, 15, 30];
/** A pixel differs if a channel differs by more than this (of 255). */
const CHANNEL_LIMIT = 64;
/** The share of a picture's pixels that may differ, beyond a device px:
 *  where the renderer's centre-line test and the painter's order cut a line
 *  a little differently (webgl/svg.ts). */
const LIMIT = 0.002;

interface Result {
  readonly engine: Engine;
  readonly seconds: number;
  readonly differing: number;
}

/** The share of pixels that differ between two PNGs on `page` (served),
 *  and a picture of them side by side over a picture of the differences. */
async function compare(
  page: Page,
  live: string,
  drawn: string,
): Promise<{ share: number; picture: string }> {
  return page.evaluate(
    async ({ live, drawn, limit }) => {
      const load = async (source: string): Promise<HTMLImageElement> => {
        const image = new Image();
        image.src = source;
        await image.decode();
        return image;
      };
      const [first, second] = await Promise.all([load(live), load(drawn)]);
      const width = first.naturalWidth;
      const height = first.naturalHeight;
      if (second.naturalWidth !== width || second.naturalHeight !== height) {
        throw new Error(
          `sizes differ: ${String(width)}x${String(height)} and ${String(second.naturalWidth)}x${String(second.naturalHeight)}`,
        );
      }
      const pixels = (image: HTMLImageElement): Uint8ClampedArray => {
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const context = canvas.getContext("2d");
        if (!context) throw new Error("no 2D canvas");
        context.drawImage(image, 0, 0);
        return context.getImageData(0, 0, width, height).data;
      };
      const [one, other] = [pixels(first), pixels(second)];
      const out = document.createElement("canvas");
      out.width = width * 3;
      out.height = height;
      const context = out.getContext("2d");
      if (!context) throw new Error("no 2D canvas");
      context.drawImage(first, 0, 0);
      context.drawImage(second, width, 0);
      const marks = context.createImageData(width, height);
      let differing = 0;
      // a pixel differs if no pixel of the other picture within one device
      // px matches it: an edge that antialiasing puts a little apart does
      // not count, a part that is missing or out of place does
      const gap = (from: number, x: number, y: number): number => {
        let best = Infinity;
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            const [nx, ny] = [x + dx, y + dy];
            if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
            const to = (ny * width + nx) * 4;
            let worst = 0;
            for (let channel = 0; channel < 3; channel++) {
              worst = Math.max(
                worst,
                Math.abs(
                  (one[from + channel] ?? 0) - (other[to + channel] ?? 0),
                ),
              );
            }
            best = Math.min(best, worst);
          }
        }
        return best;
      };
      for (let index = 0; index < one.length; index += 4) {
        const pixel = index / 4;
        const differs =
          gap(index, pixel % width, Math.floor(pixel / width)) > limit;
        if (differs) differing += 1;
        marks.data[index] = differs ? 200 : 250;
        marks.data[index + 1] = differs ? 0 : 250;
        marks.data[index + 2] = differs ? 0 : 250;
        marks.data[index + 3] = 255;
      }
      context.putImageData(marks, width * 2, 0);
      return {
        share: differing / (width * height),
        picture: out.toDataURL(),
      };
    },
    { live, drawn, limit: CHANNEL_LIMIT },
  );
}

async function main(out: string): Promise<void> {
  await mkdir(out, { recursive: true });
  const [frontmatter, palette] = await Promise.all([
    coverFrontmatter(),
    referencePalette(),
  ]);
  const watch = makeArt(null).art;
  const picture = figurePicture(watch, frontmatter, 0, palette);
  if ("reason" in picture) {
    throw new Error(`the cover cannot be an SVG: ${picture.reason}`);
  }
  await writeFile(join(out, "featured.svg"), sceneSvg(picture));
  const state = figureState(frontmatter, 0);
  check(state !== undefined, "the cover shows no watch");
  const stage = stageState(watch, state);
  const pieces = shownPieces(watch, stage).map((piece) => piece.name);
  const { crop, period } = picture;
  // the probe's clock at the SVG's start: the moment of the figure's still
  const startTime = stillMoment(watch.design.timing, state).time;
  // the middles of the two ticks, where the escape wheel and the train move
  const ticks = ([0, 1] as const).map((window) => {
    const time = windowMiddle(window) * period - startTime;
    return time - Math.floor(time / period) * period;
  });
  const moments = [
    ...SHARES.map((share) => share * period),
    ...ticks,
    ...LATER_LOOPS.flatMap((loop) => ticks.map((tick) => tick + loop * period)),
  ].sort((first, second) => first - second);
  // the renderer's frames, whole slide, then cropped below
  await withProbe((page) =>
    drawFrames(
      page,
      Object.fromEntries(
        moments.map((seconds) => {
          const time = startTime + seconds;
          return [
            `live-${seconds.toFixed(3)}.png`,
            {
              view: stage.view,
              tilt: 0,
              time,
              swing: balanceAngle(watch.design.timing, time),
              size: [
                watch.scene.slide[0] * SCALE,
                watch.scene.slide[1] * SCALE,
              ],
              only: pieces,
              rest: 0,
            },
          ];
        }),
      ),
      out,
    ),
  );
  const width = Math.round(crop.width);
  const height = Math.round(crop.height);
  const results: Result[] = [];
  for (const engine of Object.keys(ENGINES) as Engine[]) {
    await withBrowser(engine, async (browser) => {
      const { page, problems } = await openPage(browser, out, {
        viewport: { width, height },
        deviceScaleFactor: SCALE,
      });
      for (const seconds of moments) {
        await page.goto(`${ORIGIN}/featured.svg`);
        await page.evaluate((at) => {
          const svg = document.documentElement;
          if (!(svg instanceof SVGSVGElement)) throw new Error("not an SVG");
          svg.pauseAnimations();
          svg.setCurrentTime(at);
        }, seconds);
        await page.screenshot({
          path: join(out, `${engine}-${seconds.toFixed(3)}.png`),
        });
      }
      check(problems().length === 0, `${engine}: ${problems().join("; ")}`);
    });
  }
  // the comparisons, in one Chromium page that reads the files
  await withBrowser("chromium", async (browser) => {
    const { page } = await openPage(browser, out);
    // a page of the same origin, so that its canvases may read the pictures
    await writeFile(
      join(out, "compare.html"),
      "<!DOCTYPE html><title>compare</title>",
    );
    await page.goto(`${ORIGIN}/compare.html`);
    for (const seconds of moments) {
      const name = seconds.toFixed(3);
      // the live frame, cropped to the picture's box
      const cropped = await page.evaluate(
        async ({ source, box }) => {
          const image = new Image();
          image.src = source;
          await image.decode();
          const canvas = document.createElement("canvas");
          canvas.width = box.width;
          canvas.height = box.height;
          const context = canvas.getContext("2d");
          if (!context) throw new Error("no 2D canvas");
          context.drawImage(
            image,
            box.left,
            box.top,
            box.width,
            box.height,
            0,
            0,
            box.width,
            box.height,
          );
          return canvas.toDataURL();
        },
        {
          source: `${ORIGIN}/live-${name}.png`,
          box: {
            left: Math.round(crop.left * SCALE),
            top: Math.round(crop.top * SCALE),
            width: width * SCALE,
            height: height * SCALE,
          },
        },
      );
      await writeFile(
        join(out, `live-crop-${name}.png`),
        Buffer.from(cropped.slice(cropped.indexOf(",") + 1), "base64"),
      );
      for (const engine of Object.keys(ENGINES) as Engine[]) {
        const { share, picture } = await compare(
          page,
          `${ORIGIN}/live-crop-${name}.png`,
          `${ORIGIN}/${engine}-${name}.png`,
        );
        await writeFile(
          join(out, `compare-${engine}-${name}.png`),
          Buffer.from(picture.slice(picture.indexOf(",") + 1), "base64"),
        );
        results.push({ engine, seconds, differing: share });
      }
    }
  });
  await writeFile(join(out, "report.json"), JSON.stringify(results, null, 1));
  const svgBytes = (await readFile(join(out, "featured.svg"))).byteLength;
  for (const { engine, seconds, differing } of results) {
    console.log(
      `${engine.padEnd(8)} ${seconds.toFixed(3)} s: ${(differing * 100).toFixed(2)}% of pixels differ`,
    );
  }
  console.log(`featured.svg: ${String(svgBytes)} bytes`);
  const worst = results.filter((result) => result.differing > LIMIT);
  if (worst.length > 0) {
    console.error(
      `more than ${String(LIMIT * 100)}% of pixels differ: ${worst
        .map((result) => `${result.engine} at ${result.seconds.toFixed(3)} s`)
        .join(", ")}`,
    );
    process.exitCode = 1;
  }
}

if (import.meta.main) {
  const { positionals } = parseArgs({ allowPositionals: true });
  const [out] = positionals;
  if (positionals.length !== 1 || out === undefined) {
    console.error("usage: node art/featured-check.ts OUT_DIR");
    process.exitCode = 2;
  } else {
    await main(out);
  }
}
