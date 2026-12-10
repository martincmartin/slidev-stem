// The browsers that the art scripts drive, and what they give them: files
// from a directory, with no server and no port, and no request to any other
// host.

import { spawn } from "node:child_process";
import { once } from "node:events";
import { existsSync } from "node:fs";
import { readdir, stat } from "node:fs/promises";
import { join, resolve, sep } from "node:path";
import { Readable } from "node:stream";
import { chromium } from "playwright-chromium";
import type {
  Browser,
  BrowserContext,
  BrowserContextOptions,
  Frame,
  Page,
} from "playwright-chromium";
import { firefox } from "playwright-firefox";
import { webkit } from "playwright-webkit";

/** The engines that a talk must work in (../../docs/talks.md, "Browser
 *  support"). Playwright's WebKit is not Safari itself. */
export const ENGINES = { chromium, firefox, webkit };
export type Engine = keyof typeof ENGINES;

export function isEngine(name: string): name is Engine {
  return Object.hasOwn(ENGINES, name);
}

/** Chromium's arguments: WebGL on the GPU, as Chrome draws a talk, or, where
 *  there is none (Linux without /dev/dri), ANGLE's SwiftShader, the faster of
 *  its software renderers. The same as stem/tools/browser.ts's: a talk does
 *  not import the house tools. */
const CHROMIUM_GPU = [
  "--use-angle=metal",
  "--enable-gpu",
  "--ignore-gpu-blocklist",
];
const CHROMIUM_NO_GPU = ["--use-angle=swiftshader"];

/** ms: the longest wait for a page. */
const TIMEOUT_MS = 60_000;

/** The host that a served page answers for. No real host ends in `.test`. */
const HOST = "files.test";
/** Where to load a served page from: https, a secure context, as a published
 *  deck is. */
export const ORIGIN = `https://${HOST}`;

async function isFile(path: string): Promise<boolean> {
  return (await stat(path).catch(() => undefined))?.isFile() ?? false;
}

/** Exit with a message if `deck` is not a built deck. */
export function requireDeck(deck: string): void {
  if (!existsSync(join(deck, "index.html"))) {
    console.error(`${deck} has no index.html: build the deck first`);
    process.exit(2);
  }
}

/** The path of part `part`'s local post (../wordpress/local-posts.ts), in
 *  the deck: `post/<part>/`. */
export function localPostPath(part: number): string {
  return `post/${String(part)}/`;
}

/** The number of local posts in `deck` (../wordpress/local-posts.ts): its
 *  post/<part>/ directories. */
async function localPostCount(deck: string): Promise<number> {
  const entries = await readdir(join(deck, "post"), {
    withFileTypes: true,
  }).catch(() => []);
  return entries.filter(
    (entry) => entry.isDirectory() && /^[1-9]\d*$/.test(entry.name),
  ).length;
}

/** The number of local posts in `deck`; exit with a message if it has
 *  fewer than `parts`. */
export async function requireLocalPosts(
  deck: string,
  parts: number,
): Promise<number> {
  const count = await localPostCount(deck);
  if (count < parts) {
    console.error(
      `${deck} has no local posts: run \`pnpm article:posts ${deck}\` first`,
    );
    process.exit(2);
  }
  return count;
}

/** An X server of its own, where there is no display: on Linux without one,
 *  headless Firefox has no WebGL, and draws no watch; with one, it draws in
 *  software, with Mesa (../../docs/talks.md, "Cloud sessions"). Null where a display exists,
 *  where Xvfb is not installed, and off Linux. */
async function privateDisplay(): Promise<{
  readonly name: string;
  readonly stop: () => void;
} | null> {
  if (process.platform !== "linux" || process.env["DISPLAY"]) return null;
  // -displayfd: Xvfb picks a free display and writes its number to fd 3
  const server = spawn(
    "Xvfb",
    ["-displayfd", "3", "-screen", "0", "1280x1024x24", "-nolisten", "tcp"],
    { stdio: ["ignore", "ignore", "ignore", "pipe"] },
  );
  const failed = once(server, "error").then(() => "");
  const output = server.stdio[3];
  const number =
    output instanceof Readable
      ? (async () => {
          let text = "";
          for await (const chunk of output) {
            text += String(chunk);
            if (text.includes("\n")) break;
          }
          return text.trim();
        })()
      : Promise.resolve("");
  const display = await Promise.race([number, failed]);
  if (display === "") {
    server.kill();
    return null;
  }
  return { name: `:${display}`, stop: () => server.kill() };
}

/** Start `engine`, give `use` the browser, and close it after. Chromium
 *  draws WebGL on the GPU where there is one; Firefox gets an X server of its
 *  own where there is no display. */
export async function withBrowser<T>(
  engine: Engine,
  use: (browser: Browser) => Promise<T>,
): Promise<T> {
  const gpu = process.platform === "darwin" || existsSync("/dev/dri");
  const display = engine === "firefox" ? await privateDisplay() : null;
  try {
    const browser = await ENGINES[engine].launch(
      engine === "chromium"
        ? { args: gpu ? CHROMIUM_GPU : CHROMIUM_NO_GPU }
        : display
          ? { env: { ...process.env, DISPLAY: display.name } }
          : {},
    );
    try {
      return await use(browser);
    } finally {
      await browser.close();
    }
  } finally {
    display?.stop();
  }
}

/** Answer the requests of `context` from `directory`: a file at its path, a
 *  directory's index.html, as a static host serves them, and the deck's
 *  index.html for any other path (a deck's routes: Slidev uses history
 *  routing). A request to any other host is aborted and recorded in
 *  `outside`, which the caller checks: the art must work offline. */
async function serveFrom(
  context: BrowserContext,
  directory: string,
  outside: string[],
): Promise<void> {
  const root = resolve(directory);
  await context.route("**/*", async (route) => {
    const url = new URL(route.request().url());
    // the page's own; WebKit routes them too
    if (url.protocol === "blob:" || url.protocol === "data:") {
      await route.continue();
      return;
    }
    if (url.host !== HOST) {
      outside.push(url.href);
      await route.abort();
      return;
    }
    const path = resolve(root, `.${decodeURIComponent(url.pathname)}`);
    const inside = path === root || path.startsWith(root + sep);
    const files = inside ? [path, join(path, "index.html")] : [];
    let served = join(root, "index.html");
    for (const file of files) {
      if (await isFile(file)) {
        served = file;
        break;
      }
    }
    // Playwright gives the content type from the file's extension.
    await route.fulfill({ path: served });
  });
}

/** A page in a fresh context of its own (no saved data, as a private
 *  window), served from a directory. */
export interface ServedPage {
  readonly page: Page;
  /** The page's errors and its requests outside the directory, so far. */
  readonly problems: () => string[];
}

/** Open a page in `browser`, in a new context with `options`, served from
 *  `directory`. */
export async function openPage(
  browser: Browser,
  directory: string,
  options: BrowserContextOptions = {},
): Promise<ServedPage> {
  const context = await browser.newContext(options);
  context.setDefaultTimeout(TIMEOUT_MS);
  const outside: string[] = [];
  await serveFrom(context, directory, outside);
  const page = await context.newPage();
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(`page error: ${error.message}`));
  return {
    page,
    problems: () => [
      ...errors,
      ...outside.map((url) => `outside request: ${url}`),
    ],
  };
}

/** Goes to part `part`'s local post (../wordpress/local-posts.ts) in `page`,
 *  served at `ORIGIN`, and waits until each of its figures is live in its
 *  box, and the page loads nothing more. A page error ends the wait at once,
 *  with that error: a deck that fails to start fills no box. */
export async function showLocalPost(page: Page, part: number): Promise<void> {
  let onError: (error: Error) => void = () => undefined;
  const failed = new Promise<never>((_resolve, reject) => {
    onError = (error) => {
      reject(
        new Error(`part ${String(part)}'s post: page error: ${error.message}`),
      );
    };
  });
  // a page error after the race is over is not this wait's
  failed.catch(() => undefined);
  page.on("pageerror", onError);
  try {
    await Promise.race([
      (async () => {
        await page.goto(`${ORIGIN}/${localPostPath(part)}`);
        await page.waitForFunction(() => {
          const boxes = document.querySelectorAll("[data-article-figure]");
          return (
            document.querySelectorAll(
              "[data-article-figure] > .article-host-figure",
            ).length === boxes.length
          );
        });
        await page.waitForLoadState("networkidle");
      })(),
      failed,
    ]);
  } finally {
    page.off("pageerror", onError);
  }
}

/** Open a page of the built deck in `deck`, as `openPage` does, with a
 *  screen wake lock that a headless browser cannot give
 *  (../../docs/talks.md, "Browser support"). */
export async function openDeck(
  browser: Browser,
  deck: string,
  options: BrowserContextOptions = {},
): Promise<ServedPage> {
  const served = await openPage(browser, deck, options);
  await served.page.context().addInitScript(() => {
    const sentinel = {
      released: false,
      type: "screen",
      onrelease: null,
      release: () => Promise.resolve(),
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
      dispatchEvent: () => true,
    };
    Object.defineProperty(navigator, "wakeLock", {
      value: {
        request: (type: string) =>
          type === "screen"
            ? Promise.resolve(sentinel)
            : Promise.reject(new TypeError(`no wake lock of type ${type}`)),
      },
    });
  });
  return served;
}

/** The selector of slide `slide`'s page. */
export function slideSelector(slide: number): string {
  return `[data-slidev-no="${String(slide)}"]`;
}

/** Let Vue apply its changes and the browser paint them, in `target`: a
 *  page, or a frame in one. */
export async function paint(target: Page | Frame): Promise<void> {
  await target.evaluate(
    () =>
      new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve)),
      ),
  );
}

/** Wait until `slide` is on the screen in `target` (a page, or a frame in
 *  one) and settled: each `data-waitfor` of the slide has its target, and an
 *  image target has loaded (as `slidev export` waits for them). In print
 *  mode Slidev draws every slide, and only this one has a size. */
export async function slideSettled(
  target: Page | Frame,
  slide: number,
): Promise<void> {
  const selector = slideSelector(slide);
  await target.waitForSelector(selector, { state: "visible" });
  await target.waitForFunction((selector) => {
    const slide = document.querySelector(selector);
    return (
      slide !== null &&
      [...slide.querySelectorAll<HTMLElement>("[data-waitfor]")].every(
        (host) => {
          const target = host.querySelector(host.dataset["waitfor"] ?? "");
          return (
            target !== null &&
            (!(target instanceof HTMLImageElement) ||
              (target.complete && target.naturalWidth > 0))
          );
        },
      )
    );
  }, selector);
  await paint(target);
}
