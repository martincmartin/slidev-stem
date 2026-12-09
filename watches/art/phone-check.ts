// Does each part of the article, as its post, read on a phone?
//
//     node art/phone-check.ts DECK_DIR [--shots DIR]   # also `pnpm art:phone`
//
// DECK_DIR is the built deck, with its local posts (`pnpm article:posts
// DECK_DIR`, wordpress/local-posts.ts): the site's page with the post in it,
// as readers get it. Each post loads in each engine at a phone's size: WebKit as an iPhone, Chromium as an Android phone, and Firefox at the
// Android phone's size (Playwright cannot make Firefox a phone: no mobile
// viewport, no touch). It fails on a page error, an error that the page logs
// (a production Vue build logs an error in a render, and goes on: the
// figures of Chrome before 142 failed so), a request outside the deck,
// a page that scrolls sideways, an element of the post's content past the
// screen's edge, and a small touch target in it (phone.ts). The site's own
// header, footer and comments are the theme's, not the talk's. With
// --shots, it writes the top of each post and each figure as a PNG to DIR, for a person to look at: the check cannot
// tell whether a figure reads well (../docs/article.md, "On a phone").
// Emulation is not a phone: its GPU, memory and touch scrolling are the
// computer's.

import { mkdir, readdir } from "node:fs/promises";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { devices } from "playwright-chromium";
import type { BrowserContextOptions, Page } from "playwright-chromium";
import { ORIGIN, openDeck, requireDeck, withBrowser } from "./browser.ts";
import type { Engine } from "./browser.ts";
import { phoneProblems } from "./phone.ts";
import type { PhonePage } from "./phone.ts";

/** A phone that an engine plays. */
interface Phone {
  readonly name: string;
  readonly engine: Engine;
  readonly options: BrowserContextOptions;
}

const IPHONE = devices["iPhone 15"];
const ANDROID = devices["Pixel 7"];
const PHONES: readonly Phone[] = [
  { name: "iphone", engine: "webkit", options: IPHONE },
  { name: "android", engine: "chromium", options: ANDROID },
  {
    name: "firefox",
    engine: "firefox",
    options: {
      viewport: ANDROID.viewport,
      deviceScaleFactor: ANDROID.deviceScaleFactor,
    },
  },
];

/** ms for a figure in view to draw, before its screenshot. */
const DRAW_MS = 1_000;

/** Measure the page that `page` shows (phone.ts). */
async function measure(page: Page): Promise<PhonePage> {
  return page.evaluate(() => {
    const name = (element: Element): string => {
      const id = element.closest("[id]")?.id;
      const kind = `${element.tagName.toLowerCase()}.${element.classList[0] ?? ""}`;
      const label = element.getAttribute("aria-label") ?? "";
      return `${kind}${label ? ` "${label}"` : ""}${id ? ` in #${id}` : ""}`;
    };
    const box = (element: Element) => {
      const rect = element.getBoundingClientRect();
      return {
        left: rect.left,
        top: rect.top,
        right: rect.right,
        bottom: rect.bottom,
      };
    };
    const content = document.querySelector(".wp-block-post-content");
    const placed = [...(content?.querySelectorAll("*") ?? [])]
      .filter(
        (element) =>
          element.parentElement?.closest(".article-figure-frame") === null,
      )
      .map((element) => ({ name: name(element), box: box(element) }));
    const targets = [
      ...(content?.querySelectorAll("button, input, select, nav a") ?? []),
    ]
      .map((element) => ({ name: name(element), box: box(element) }))
      .filter(({ box }) => box.right > box.left && box.bottom > box.top);
    return {
      width: window.innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      placed,
      targets,
    };
  });
}

/** Write the top of the page and each figure to `shots`. */
async function screenshots(
  page: Page,
  shots: string,
  prefix: string,
): Promise<void> {
  await page.evaluate(() => {
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(DRAW_MS);
  await page.screenshot({ path: join(shots, `${prefix}-top.png`) });
  const figures = page.locator("figure.article-figure");
  for (let index = 0; index < (await figures.count()); index++) {
    const figure = figures.nth(index);
    await figure.scrollIntoViewIfNeeded();
    await page.waitForTimeout(DRAW_MS);
    const number = String(index + 1).padStart(2, "0");
    await figure.screenshot({
      path: join(shots, `${prefix}-figure-${number}.png`),
    });
  }
}

/** The number of local posts in `deck`: its post/<part>/ directories. */
async function postCount(deck: string): Promise<number> {
  const entries = await readdir(join(deck, "post"), {
    withFileTypes: true,
  }).catch(() => []);
  return entries.filter(
    (entry) => entry.isDirectory() && /^[1-9]\d*$/.test(entry.name),
  ).length;
}

/** The problems of each of `parts` posts on `phone`. */
async function checkPhone(
  deck: string,
  parts: number,
  phone: Phone,
  shots: string | undefined,
): Promise<string[]> {
  return withBrowser(phone.engine, async (browser) => {
    const { page, problems } = await openDeck(browser, deck, phone.options);
    const found: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error") {
        found.push(`logged error: ${message.text().split("\n")[0] ?? ""}`);
      }
    });
    for (let part = 1; part <= parts; part++) {
      await page.goto(`${ORIGIN}/post/${String(part)}/`);
      // every figure live in its box
      await page.waitForFunction(() => {
        const boxes = document.querySelectorAll("[data-article-figure]");
        return (
          document.querySelectorAll(
            "[data-article-figure] > .article-host-figure",
          ).length === boxes.length
        );
      });
      await page.waitForLoadState("networkidle");
      found.push(
        ...phoneProblems(await measure(page)).map(
          (problem) => `part ${String(part)}: ${problem}`,
        ),
      );
      if (shots !== undefined) {
        await screenshots(page, shots, `${phone.name}-part-${String(part)}`);
      }
    }
    return [...found, ...problems()];
  });
}

if (import.meta.main) {
  const { positionals, values } = parseArgs({
    allowPositionals: true,
    options: { shots: { type: "string" } },
  });
  const [deck] = positionals;
  if (deck === undefined || positionals.length > 1) {
    console.error("usage: node art/phone-check.ts DECK_DIR [--shots DIR]");
    process.exit(2);
  }
  requireDeck(deck);
  const parts = await postCount(deck);
  if (parts === 0) {
    console.error(
      `${deck} has no local posts: run \`pnpm article:posts ${deck}\` first`,
    );
    process.exit(2);
  }
  if (values.shots !== undefined) {
    await mkdir(values.shots, { recursive: true });
  }
  const results = await Promise.all(
    PHONES.map(async (phone) => ({
      phone,
      problems: await checkPhone(deck, parts, phone, values.shots),
    })),
  );
  for (const { phone, problems } of results) {
    for (const problem of problems)
      console.log(`FAIL ${phone.name}: ${problem}`);
    if (problems.length === 0) {
      console.log(
        `ok ${phone.name}: each of the ${String(parts)} posts fits a phone`,
      );
    }
  }
  if (values.shots !== undefined) console.log(`screenshots: ${values.shots}`);
  process.exitCode = results.some(({ problems }) => problems.length > 0)
    ? 1
    : 0;
}
