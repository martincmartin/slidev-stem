// A still of each figure of the article, for its part's post: the post shows
// it until the deck draws the figure live, and a figure that is not live is
// its still (draft.ts uploads them). Run after `slidev build`; `pnpm article`
// does both.
//
//   node wordpress/stills.ts DECK
//
// DECK is the built deck. This writes its local posts (local-posts.ts),
// opens each in Chromium, and takes a still of each figure, as it shows in
// its box when it has settled: DECK/post/<part>/figures/<id>.png
// (../docs/article.md, "The stills").
import { mkdir } from "node:fs/promises";
import { join } from "node:path";
import { parseArgs } from "node:util";
import {
  localPostPath,
  ORIGIN,
  openDeck,
  requireDeck,
  showLocalPost,
  withBrowser,
} from "../art/browser.ts";
import { writeLocalPosts } from "./local-posts.ts";

/** ms: after a figure scrolls into view, before its still: it draws, and a
 *  step's moves end. */
const SETTLE_MS = 2500;
/** The stills' pixels per CSS px: sharp on a high-density screen. */
const STILL_SCALE = 2;
/** The window: wide enough for a figure at its widest, the posts' 980 px
 *  (`.article-wide`, ../addons/article/post.ts). */
const VIEWPORT = { width: 1440, height: 900 };

/** A PNG's width and height in px, from its header (its IHDR chunk).
 *  `name` names the file in an error. */
export function pngSize(
  bytes: Uint8Array,
  name: string,
): { width: number; height: number } {
  const header = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const chunk = String.fromCharCode(...bytes.subarray(12, 16));
  if (bytes.byteLength < 24 || chunk !== "IHDR") {
    throw new Error(`${name} is not a PNG`);
  }
  return { width: header.getUint32(16), height: header.getUint32(20) };
}

/** The folder of part `part`'s stills, from a built deck's root, as the
 *  path of a URL: `post/<part>/figures/`, beside its local post. */
export function stillsPath(part: number): string {
  return `${localPostPath(part)}figures/`;
}

/** Writes the stills of each part's figures, and returns how many. */
async function writeStills(deck: string): Promise<number> {
  const parts = await writeLocalPosts(deck, ORIGIN);
  return withBrowser("chromium", async (browser) => {
    let stills = 0;
    for (let part = 1; part <= parts; part++) {
      const { page, problems } = await openDeck(browser, deck, {
        viewport: VIEWPORT,
        deviceScaleFactor: STILL_SCALE,
        reducedMotion: "no-preference",
      });
      try {
        await showLocalPost(page, part);
        await page.evaluate(() => document.fonts.ready);
        const boxes = page.locator("[data-article-figure]");
        const count = await boxes.count();
        // a part with no figures (Part 3, which has no article text) has no
        // "Pause all figures" button: the deck adds it for figures only
        if (count === 0) {
          console.log(`part ${String(part)}: no figures, no stills`);
          continue;
        }
        // "Pause all figures": a paused figure is not drawn and keeps its
        // picture. Without a GPU each frame of a figure takes up to 0.4 s, and
        // a scroll or a screenshot waits for frames, so both are done paused.
        // Sent as an event: a click would wait for frames too. It reads the
        // button's state, so a page that starts paused works too. See
        // ../tasks/2026-10-22-article-prerender-speed/.
        const pauseAll = page.locator("[data-article-pause-all] button");
        const setPaused = async (paused: boolean) => {
          const pressed = String(paused);
          if ((await pauseAll.getAttribute("data-paused")) === pressed) return;
          await pauseAll.dispatchEvent("click");
          await page
            .locator(
              `[data-article-pause-all] button[data-paused="${pressed}"]`,
            )
            .waitFor({ state: "attached" });
        };
        await setPaused(true);
        const out = join(deck, stillsPath(part));
        await mkdir(out, { recursive: true });
        for (let index = 0; index < count; index++) {
          const box = boxes.nth(index);
          const id = await box.getAttribute("data-article-figure");
          if (!id) throw new Error(`figure ${String(index)} has no id`);
          await box.scrollIntoViewIfNeeded();
          await setPaused(false);
          await page.waitForTimeout(SETTLE_MS);
          await setPaused(true);
          await box
            .locator(".article-figure-frame")
            .screenshot({ path: join(out, `${id}.png`) });
        }
        const found = problems();
        if (found.length > 0) {
          throw new Error(
            `the post of part ${String(part)}: ${found.join("; ")}`,
          );
        }
        console.log(`part ${String(part)}: ${String(count)} stills in ${out}`);
        stills += count;
      } finally {
        await page.context().close();
      }
    }
    return stills;
  });
}

if (import.meta.main) {
  const { positionals } = parseArgs({ allowPositionals: true });
  const [deck] = positionals;
  if (deck === undefined || positionals.length !== 1) {
    console.error("usage: node wordpress/stills.ts DECK");
    process.exitCode = 2;
  } else {
    requireDeck(deck);
    await writeStills(deck);
  }
}
