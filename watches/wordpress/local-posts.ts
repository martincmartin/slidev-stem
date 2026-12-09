// Each part as its post, as local files: the site's page (the copy in
// addons/article/theme/), the post's content, with every figure live and no
// still, and the post's loader, for an embed build beside them. The checks
// read them (art/phone-check.ts, art/privacy-check.ts): the layout and the
// code that readers get, with nothing published (docs/article.md, "The local
// posts").
//
//   node wordpress/local-posts.ts DECK [--origin URL]   # also `pnpm article:posts DECK`
//
// DECK is the built deck. It writes DECK/embed/ (the embed build, at
// <URL><base>embed/), DECK/post/theme/ (the site's styles and fonts) and
// DECK/post/<part>/index.html. URL: the origin that serves DECK, by default
// the checks' (art/browser.ts).
import { cp, mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import type { Page } from "playwright-chromium";
import { buildEmbed, builtBase } from "../addons/article/embed.ts";
import {
  PLACEHOLDER_STILL,
  POST_CATEGORY,
  postContent,
  postScript,
  withServerBlocks,
} from "../addons/article/post.ts";
import { postPage } from "../addons/article/theme/page.ts";
import { ORIGIN } from "../art/browser.ts";
import { makeGlobe } from "../globe/model.ts";
import { htmlPartPages } from "../watch/article-text.ts";
import { makeArt } from "../watch/art.ts";
import { deckSlides, TALK } from "../watch/deck.ts";
import { headmatter, paletteColours } from "./talk.ts";

const USAGE = "usage: node wordpress/local-posts.ts DECK [--origin URL]";

/** The copy of the site's page. */
const THEME = fileURLToPath(
  new URL("../addons/article/theme/", import.meta.url),
);

/** The date on the local posts. Any date: a fixed one keeps their files the
 *  same from day to day, and validation reuses a check of the same files. */
const DATE = "January 1, 2026";

/** Writes the local posts into `deck`, a built deck that `origin` serves,
 *  and returns how many there are: one for each part. */
export async function writeLocalPosts(
  deck: string,
  origin: string,
): Promise<number> {
  const site = `${origin}${builtBase(await readFile(join(deck, "index.html"), "utf8"))}`;
  const embed = `${site}embed/`;
  const posts = join(deck, "post");
  buildEmbed(TALK, embed, join(deck, "embed"));
  await mkdir(join(posts, "theme"), { recursive: true });
  await Promise.all([
    cp(join(THEME, "site.css"), join(posts, "theme", "site.css")),
    cp(join(THEME, "assets"), join(posts, "theme", "assets"), {
      recursive: true,
    }),
  ]);
  const template = await readFile(join(THEME, "post.html"), "utf8");
  const head = await headmatter();
  const colours = await paletteColours(head);
  const source = head["articleSource"];
  const pages = htmlPartPages(await deckSlides(), makeArt(makeGlobe).art);
  await Promise.all(
    pages.map(async (page, index) => {
      const part = index + 1;
      const post = postContent(page, {
        pageUrl: new URL(`article/${String(part)}/`, site),
        colours,
        handlingOf: () => PLACEHOLDER_STILL,
        source: typeof source === "string" ? source : null,
        postOf: (other) => `${site}post/${String(other)}/`,
        licenses: `${embed}licenses.txt`,
      });
      const content = withServerBlocks(
        `${post.content}\n\n${postScript(embed, part)}`,
        POST_CATEGORY,
        DATE,
      );
      const dir = join(posts, String(part));
      await mkdir(dir, { recursive: true });
      await writeFile(
        join(dir, "index.html"),
        postPage(template, {
          title: post.title,
          content,
          stylesheet: "../theme/site.css",
        }),
      );
    }),
  );
  console.log(
    `${String(pages.length)} local posts: ${site}post/1/ to ${site}post/${String(pages.length)}/`,
  );
  return pages.length;
}

/** Goes to part `part`'s local post in `page`, served at the checks' origin
 *  (art/browser.ts), and waits until each of its figures is live in its box,
 *  and the page loads nothing more. */
export async function showLocalPost(page: Page, part: number): Promise<void> {
  await page.goto(`${ORIGIN}/post/${String(part)}/`);
  await page.waitForFunction(() => {
    const boxes = document.querySelectorAll("[data-article-figure]");
    return (
      document.querySelectorAll("[data-article-figure] > .article-host-figure")
        .length === boxes.length
    );
  });
  await page.waitForLoadState("networkidle");
}

if (import.meta.main) {
  const { positionals, values } = parseArgs({
    allowPositionals: true,
    options: { origin: { type: "string", default: ORIGIN } },
  });
  const [deck] = positionals;
  const origin = values.origin.replace(/\/+$/, "");
  if (positionals.length !== 1 || deck === undefined) {
    console.error(USAGE);
    process.exitCode = 2;
  } else if (!/^https?:\/\/[^/]+$/.test(origin)) {
    console.error(`--origin: ${origin} is not an origin\n${USAGE}`);
    process.exitCode = 2;
  } else {
    await writeLocalPosts(deck, origin);
  }
}
