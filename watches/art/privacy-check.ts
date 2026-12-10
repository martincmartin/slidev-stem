// Do the live watch and a paused article voyage work without canvas pixel reads?
//
//     node art/privacy-check.ts DECK_DIR    # also `pnpm art:privacy DECK_DIR`
//
// DECK_DIR is the built deck, with its local posts (`pnpm article:posts
// DECK_DIR`, wordpress/local-posts.ts): the voyage is in Part 2's post, as
// readers get it. Each engine starts in a fresh context, with no
// saved browser data, and 2D canvas pixel reads throw: that is the
// restriction that once left a slide blank in Safari's private window, when
// the palette was read from canvas pixels (../../docs/webgl.md, "Checks").
// Playwright's WebKit is not Safari's private window. The engines run at
// once, each in its own browser.

import { parseArgs } from "node:util";
import {
  ENGINES,
  ORIGIN,
  isEngine,
  localPostPath,
  openDeck,
  requireDeck,
  requireLocalPosts,
  withBrowser,
} from "./browser.ts";
import type { Engine } from "./browser.ts";

/** ms for cover startup or a paused voyage step to finish. The step goes
 *  from the Juan Fernández search's start to the end of its west leg: 11
 *  days at 0.7 s a day (7.7 s, `DAY_SECONDS` in globe/stories.ts). */
const CHECK_TIMEOUT_MS = 10_000;

/** The problems of `engine`: cover startup and a paused article step. */
async function checkEngine(deck: string, engine: Engine): Promise<string[]> {
  return withBrowser(engine, async (browser) => {
    const { page, problems } = await openDeck(browser, deck);
    await page.context().addInitScript(() => {
      CanvasRenderingContext2D.prototype.getImageData = () => {
        throw new Error("Canvas pixel read blocked by the privacy check");
      };
    });
    try {
      await page.goto(`${ORIGIN}/1`, { waitUntil: "domcontentloaded" });
      await page.waitForFunction(
        () =>
          window.watchStage !== undefined &&
          document
            .querySelector(".watch-canvas")
            ?.getAttribute("data-watch") !== "null",
        undefined,
        { timeout: CHECK_TIMEOUT_MS },
      );
      // the voyage is in Part 2's post: all its figures paused
      await page.goto(`${ORIGIN}/${localPostPath(2)}`);
      await page.locator("[data-article-pause-all] button").click();
      const voyage = page.locator("#hunt-for-juan-fernandez-island-1741-1");
      await voyage.scrollIntoViewIfNeeded();
      await voyage
        .getByRole("button", { name: "Step 3 of 4", exact: true })
        .click();
      await page.waitForFunction(
        () =>
          document.querySelector(
            '#hunt-for-juan-fernandez-island-1741-1 [data-map="juan fernandez"] .count-number',
          )?.textContent === "66",
        undefined,
        { timeout: CHECK_TIMEOUT_MS },
      );
    } catch (error) {
      const why = error instanceof Error ? error.message : String(error);
      return [
        `the cover or paused article voyage failed: ${why.split("\n")[0] ?? why}`,
        ...problems(),
      ];
    }
    return problems();
  });
}

const { positionals } = parseArgs({ allowPositionals: true });
const [deck] = positionals;
if (deck === undefined || positionals.length > 1) {
  console.error("usage: node art/privacy-check.ts DECK_DIR");
  process.exit(2);
}
requireDeck(deck);
// the voyage is in Part 2's post
await requireLocalPosts(deck, 2);
const results = await Promise.all(
  Object.keys(ENGINES)
    .filter(isEngine)
    .map(async (engine) => ({
      engine,
      problems: await checkEngine(deck, engine),
    })),
);
for (const { engine, problems } of results) {
  for (const problem of problems) console.log(`FAIL ${engine}: ${problem}`);
  if (problems.length === 0) {
    console.log(
      `ok ${engine}: cover and paused article voyage passed with canvas pixel reads blocked`,
    );
  }
}
process.exitCode = results.some(({ problems }) => problems.length > 0) ? 1 : 0;
