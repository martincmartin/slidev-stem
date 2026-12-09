// The article as static pages: run after `slidev build`.
//
//     node addons/article/prerender.ts [DIST] [--origin URL]
//
// DIST (default dist/) is the built deck. URL is the site's origin, such as
// https://martincmartin.github.io: with it, each page's head has its own
// address and its first figure's still as a link's preview image, which
// need absolute URLs; without it, they are left out. The script serves it on a free port,
// opens each of the article's pages (/article/1/, /article/2/, ...) in
// Chromium, and takes a still of each figure, as it shows when it has
// settled. It writes DIST/article/<part>/index.html: the deck's index.html,
// with the page's text in it as HTML and each figure a still
// (DIST/article/<part>/figures/<id>.png). So a page reads with no
// JavaScript, a search engine sees its text, and it can be kept as files.
// With JavaScript, the deck's own code starts at the page, and the live
// article takes the static one's place. DIST/article/index.html sends a
// reader to the first page.
//
// With --origin, it also makes the embed build at DIST/embed/: the deck that
// a blog post loads, to draw the article's figures into the post's own page.
// Its base is an absolute URL, `<origin><base>embed/`, so it needs the
// origin (docs/article.md, "The figures in another page").
//
// The pages are at /article/<part>/ on any static host, with no rewrite
// rules. Build the deck with Slidev's --base if it is not at the host's root.
// docs/article.md has the rest.

import { execFileSync } from "node:child_process";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, join, resolve, sep } from "node:path";
import { parseArgs } from "node:util";
import { chromium } from "playwright-chromium";
import type { Browser } from "playwright-chromium";
import { redirectPage, staticPage } from "./static-page.ts";
import type { PreviewImage } from "./static-page.ts";

const { positionals, values } = parseArgs({
  allowPositionals: true,
  options: { origin: { type: "string" } },
});
if (positionals.length > 1) {
  console.error(
    "usage: node addons/article/prerender.ts [DIST] [--origin URL]",
  );
  process.exit(2);
}
/** The site's origin, with no slash at its end, or `null`. */
const origin = values.origin?.replace(/\/+$/, "") ?? null;
if (origin !== null && !/^https?:\/\/[^/]+$/.test(origin)) {
  console.error(
    `--origin: ${origin} is not an origin, such as https://example.org`,
  );
  process.exit(2);
}
const dist = resolve(positionals[0] ?? "dist");
const out = join(dist, "article");
/** ms: after a figure scrolls into view, before its still: it draws, and a
 *  step's moves end. */
const SETTLE_MS = 2500;
/** The stills' pixels per CSS px: sharp on a high-density screen. */
const STILL_SCALE = 2;

const TYPES: Readonly<Record<string, string>> = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".json": "application/json",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

/** A PNG's width and height, from its header (its IHDR chunk). */
async function pngSize(
  path: string,
): Promise<{ width: number; height: number }> {
  const header = await readFile(path);
  if (header.toString("latin1", 12, 16) !== "IHDR") {
    throw new Error(`${path} is not a PNG`);
  }
  return { width: header.readUInt32BE(16), height: header.readUInt32BE(20) };
}

const index = await readFile(join(dist, "index.html"), "utf8");
/** The deck's base URL (Slidev's --base): where its entry script is. */
const base = /src="([^"]*)assets\/index-[^"]*\.js"/.exec(index)?.[1];
if (base === undefined) throw new Error("no entry script in index.html");
const server = createServer((request, response) => {
  const path = decodeURIComponent(
    new URL(request.url ?? "/", "http://localhost").pathname,
  );
  const file = join(dist, path.startsWith(base) ? path.slice(base.length) : "");
  const inside = file.startsWith(dist + sep);
  // the deck's routes are not files: they get its index.html
  (inside ? readFile(file) : Promise.reject(new Error("outside")))
    .then((body) => {
      response.writeHead(200, {
        "content-type": TYPES[extname(file)] ?? "application/octet-stream",
      });
      response.end(body);
    })
    .catch(() => {
      response.writeHead(200, { "content-type": "text/html" });
      response.end(index);
    });
});
await new Promise<void>((done) => {
  server.listen(0, "127.0.0.1", done);
});
const address = server.address();
if (address === null || typeof address === "string") {
  throw new Error("the server has no port");
}
/** The article's address on the server: its pages are under it. */
const articleUrl = `http://127.0.0.1:${String(address.port)}${base}article/`;
/** The article's address on the site, or `null` without its origin. */
const siteArticleUrl = origin === null ? null : `${origin}${base}article/`;

/** Writes the static page of the article's part `part` (from 1), and
 *  returns how many parts the article has. */
async function prerenderPart(browser: Browser, part: number): Promise<number> {
  const partOut = join(out, String(part));
  await mkdir(join(partOut, "figures"), { recursive: true });
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: STILL_SCALE,
    reducedMotion: "no-preference",
  });
  try {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(`${articleUrl}${String(part)}/`);
    await page.locator("header.article-header").waitFor();
    const parts = Number(
      await page
        .locator("main.article-page")
        .getAttribute("data-article-pages"),
    );
    if (!Number.isInteger(parts) || parts < part) {
      throw new Error(`the article has no part ${String(part)}`);
    }
    await page.evaluate(() => document.fonts.ready);
    const figures = page.locator("figure.article-figure");
    const count = await figures.count();
    // The page's "Pause all figures": a paused figure is not drawn and keeps its
    // picture. Without a GPU each frame of a figure takes up to 0.4 s, and a
    // scroll or a screenshot waits for frames, so both are done paused. Sent
    // as an event: a click would wait for frames too. It reads the button's
    // state, so a page that starts paused (a reader who asks for reduced
    // motion) works too. See tasks/2026-10-22-article-prerender-speed/.
    const pauseAll = page.locator(".article-motion button");
    const setPaused = async (paused: boolean) => {
      const pressed = String(paused);
      if ((await pauseAll.getAttribute("data-paused")) === pressed) return;
      await pauseAll.dispatchEvent("click");
      await page
        .locator(`.article-motion button[data-paused="${pressed}"]`)
        .waitFor({ state: "attached" });
    };
    await setPaused(true);
    for (let index = 0; index < count; index++) {
      const figure = figures.nth(index);
      const id = await figure.getAttribute("id");
      if (!id) throw new Error(`figure ${String(index)} has no id`);
      await figure.scrollIntoViewIfNeeded();
      await setPaused(false);
      await page.waitForTimeout(SETTLE_MS);
      await setPaused(true);
      await figure
        .locator(".article-figure-frame")
        .screenshot({ path: join(partOut, "figures", `${id}.png`) });
    }
    // the page as it shows, with a still in place of each figure, and no
    // controls: without the deck's code they do nothing
    const { article, styles, title, description, post, firstFigure } =
      await page.evaluate(() => {
        const main = document.querySelector("main.article-page");
        if (!main) throw new Error("no article");
        const copy = main.cloneNode(true) as HTMLElement;
        for (const figure of copy.querySelectorAll("figure.article-figure")) {
          const frame = figure.querySelector<HTMLElement>(
            ".article-figure-frame",
          );
          if (!frame) continue;
          const still = document.createElement("img");
          still.src = `figures/${figure.id}.png`;
          still.alt = frame.getAttribute("aria-label") ?? "";
          // the copy is not in the page, so its size is its style's
          still.width = Math.round(parseFloat(frame.style.width));
          still.height = Math.round(parseFloat(frame.style.height));
          still.className = "article-figure-still";
          // a reader with JavaScript gets the live figures, so a still loads
          // only near the screen, before they take its place
          still.loading = "lazy";
          still.decoding = "async";
          frame.replaceChildren(still);
          // a still does not turn
          frame.className = "article-figure-frame";
          figure.querySelector(".article-reset")?.remove();
          frame.removeAttribute("role");
          frame.removeAttribute("aria-label");
          figure.querySelector(".article-figure-controls")?.remove();
        }
        // the pause button, with its line: it is all that the line holds
        copy.querySelector(".article-motion")?.remove();
        // the styles that the article's route loaded, as paths: a link that the
        // deck's code adds holds this server's address
        const styles = [
          ...document.querySelectorAll<HTMLLinkElement>(
            'link[rel="stylesheet"]',
          ),
        ].map((link) => new URL(link.href).pathname);
        return {
          article: copy.outerHTML,
          styles,
          title: main.getAttribute("data-article-title") ?? document.title,
          description: main.getAttribute("data-article-description"),
          post: main.getAttribute("data-article-post"),
          firstFigure: copy.querySelector("figure.article-figure")?.id ?? null,
        };
      });
    if (errors.length > 0) {
      throw new Error(
        `the article's part ${String(part)} failed: ${errors.join("; ")}`,
      );
    }
    const head = [...new Set(styles)]
      .filter((path) => !index.includes(`href="${path}"`))
      .map((path) => `<link rel="stylesheet" href="${path}">`)
      .join("\n");
    const pageUrl =
      siteArticleUrl === null ? null : `${siteArticleUrl}${String(part)}/`;
    let image: PreviewImage | null = null;
    if (pageUrl !== null && firstFigure !== null) {
      const still = join("figures", `${firstFigure}.png`);
      image = {
        url: `${pageUrl}${still}`,
        ...(await pngSize(join(partOut, still))),
      };
    }
    await writeFile(
      join(partOut, "index.html"),
      staticPage(index, {
        article,
        head,
        title,
        // a part on the blog: its post is the original, and a link's
        // preview goes there
        meta: { description, url: post ?? pageUrl, canonical: post, image },
      }),
    );
    console.log(`${String(count)} figures; ${join(partOut, "index.html")}`);
    return parts;
  } finally {
    await page.close();
  }
}

const browser = await chromium.launch();
try {
  let parts = 1;
  for (let part = 1; part <= parts; part++) {
    parts = await prerenderPart(browser, part);
  }
  await writeFile(join(out, "index.html"), redirectPage("1/"));
} finally {
  await browser.close();
  server.close();
}

if (origin !== null) {
  // in the talk's directory: Slidev builds its slides.md
  execFileSync(
    "pnpm",
    [
      "exec",
      "slidev",
      "build",
      "--base",
      `${origin}${base}embed/`,
      "--out",
      join(dist, "embed"),
    ],
    {
      cwd: new URL("../..", import.meta.url),
      env: { ...process.env, ARTICLE_EMBED: "1" },
      stdio: "inherit",
    },
  );
}
