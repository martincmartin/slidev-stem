// The article's files on the deck's own site (GitHub Pages), after
// `slidev build`: the article is its posts on the blog, so the site has no
// article page (../docs/article.md, "The deck's site").
//
//   node wordpress/pages.ts DECK [--origin URL]   # also `pnpm prerender`
//
// DECK is the built deck. For each part with a post (its section's
// `articlePost`), DECK/article/<part>/index.html forwards a reader to the
// post; DECK/article/index.html forwards to the first part's post. A part
// with no post has no page. With --origin, the site's origin, it also makes
// the embed build at DECK/embed/: the deck that a post loads, at the
// absolute URL <origin><base>embed/ (../docs/article.md, "The figures in
// another page").
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { buildEmbed, builtBase } from "../addons/article/embed.ts";
import { escapeHtml } from "../addons/article/post.ts";
import { requireDeck } from "../art/browser.ts";
import { makeGlobe } from "../globe/model.ts";
import { partPosts } from "../watch/article-text.ts";
import { makeArt } from "../watch/art.ts";
import { deckSlides, TALK } from "../watch/deck.ts";

const USAGE = "usage: node wordpress/pages.ts DECK [--origin URL]";

/** A page that sends its reader to `post`, an absolute URL. A static host
 *  has no redirect rules, so the page does it: a refresh at once, which a
 *  search engine takes as a permanent redirect, the post as the page's
 *  original, and a link for a browser that does not follow the refresh. */
export function forwardPage(post: string): string {
  if (!/^https?:\/\//.test(post)) {
    throw new Error(`${post} is not an absolute http(s) URL`);
  }
  const href = escapeHtml(post);
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta http-equiv="refresh" content="0; url=${href}">
<link rel="canonical" href="${href}">
<title>The article</title>
</head>
<body>
<p><a href="${href}">Go to the article.</a></p>
</body>
</html>
`;
}

/** Writes the forwarding pages into `deck`, in place of any that were
 *  there, and returns the parts that have one. */
async function writePages(deck: string): Promise<number[]> {
  const posts = partPosts(await deckSlides(), makeArt(makeGlobe).art);
  const out = join(deck, "article");
  await rm(out, { recursive: true, force: true });
  const published = posts.flatMap((post, index) =>
    post === null ? [] : [{ part: index + 1, post }],
  );
  await Promise.all(
    published.map(async ({ part, post }) => {
      const dir = join(out, String(part));
      await mkdir(dir, { recursive: true });
      await writeFile(join(dir, "index.html"), forwardPage(post));
    }),
  );
  const first = published[0];
  if (first !== undefined) {
    await writeFile(join(out, "index.html"), forwardPage(first.post));
  }
  return published.map(({ part }) => part);
}

if (import.meta.main) {
  const { positionals, values } = parseArgs({
    allowPositionals: true,
    options: { origin: { type: "string" } },
  });
  const [deck] = positionals;
  const origin = values.origin?.replace(/\/+$/, "") ?? null;
  if (deck === undefined || positionals.length !== 1) {
    console.error(USAGE);
    process.exitCode = 2;
  } else if (origin !== null && !/^https?:\/\/[^/]+$/.test(origin)) {
    console.error(`--origin: ${origin} is not an origin\n${USAGE}`);
    process.exitCode = 2;
  } else {
    requireDeck(deck);
    const parts = await writePages(deck);
    console.log(
      `pages that forward to a post: ${parts.length > 0 ? parts.map((part) => `article/${String(part)}/`).join(", ") : "none"}`,
    );
    if (origin !== null) {
      const base = builtBase(await readFile(join(deck, "index.html"), "utf8"));
      buildEmbed(TALK, `${origin}${base}embed/`, join(deck, "embed"));
    }
  }
}
