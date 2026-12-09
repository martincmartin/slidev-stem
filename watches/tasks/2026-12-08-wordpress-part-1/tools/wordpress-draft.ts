// A part of the article as a WordPress post, through the site's REST API,
// with ONE copy of the deck drawing all its live figures (option 4 of this
// task's PLAN.md). A copy of ../../2026-12-08-wordpress-article/tools/
// wordpress-draft.ts, which made each live figure an iframe.
//
//   node tasks/2026-12-08-wordpress-part-1/tools/wordpress-draft.ts --dry-run
//   node tasks/2026-12-08-wordpress-part-1/tools/wordpress-draft.ts --create
//   node tasks/2026-12-08-wordpress-part-1/tools/wordpress-draft.ts --post ID
//
// A live figure is a box (`data-article-figure`) with its still in it. The
// post's loader fetches the embed build's index.html at `--deck`, makes the
// app's #app (with the build's style sheets, its palette and the part), and
// imports the build's script. The deck then draws each figure into its box
// (views/ArticlePage.vue, "THE FIGURES IN A POST"). Build the embed build
// with `ARTICLE_EMBED=1 pnpm exec slidev build --base <deck URL> --out DIR`.
//
// THE TOP OF THE POST. The title (the theme's), then the content: the
// subtitle, in italics; a line with the date, the category and "Source
// code" (WordPress's Date and Categories blocks, which draw the post's own
// date and category in its content); then the first figure, live. The
// post's style hides the theme's featured image and its "Written by" line,
// on the talk's posts only: no template changes (the user's decision).
//
// THE FEATURED IMAGE. The still of the post's first figure: the blog page,
// the Reader, emails and link previews show it. `--create` and `--post` set
// it.
//
// THE EXCERPT AND THE SEO FIELDS. From the part's section slide, as the
// article page's head has them: the excerpt and Jetpack's SEO description
// are its `articleDescription`, and Jetpack's SEO title is its
// `articleDocumentTitle` (empty, the post's title, if it has none).
// `--create` and `--post` set them, and replace a value set by hand.
//
// THE MORE BLOCK. After the post's first paragraph: a list of posts (the
// blog page) shows the post up to it, with a link to the rest. So a list
// does not load the deck: the loader is at the post's end.
//
// THE FROZEN DECK. A part with a frozen copy of the deck on the site
// (`FROZEN_DECKS`, made by freeze-deck.ts) uses it; else the embed build on
// GitHub Pages. The post is made from the working tree's slides.md, and the
// frozen deck from its commit's: so the tool refuses to write a post whose
// figures differ from the frozen deck's (`figureDrift`). Freeze a new copy
// then. A box that the deck has no figure for keeps its still, and the deck
// logs an error in the console.
//
// `--dry-run --stills URL` names each still at URL (`article/<part>/figures/
// <id>.png` under it) in place of uploading it: for a local mock of the post.
//
// Run it in the talk's directory, after `pnpm article` or
// `tools/pages_preview.py watches --article`: it uploads the stills that the
// prerender wrote (`dist/article/<part>/figures/<id>.png`).
//
// It reads the part as the text export does (`markdownPage`), renders its
// Markdown as the page does (`MARKDOWN`), and writes WordPress blocks. A live
// figure (one that shows the watch, plays or has steps) is a box with its
// still; any other figure is an image block of its still. Each still is
// uploaded once to the media library. A live figure's still has its size, and
// all but the first load lazily, as on the article's static page.
//
// `--create` makes a draft. `--post ID` replaces a draft's content, and
// refuses a post that is not a draft, unless `--published` is given: then it
// replaces a published post's content too (at the user's request only).
// Neither sends a status: the user publishes by hand. `--dry-run` prints the
// post as JSON, `{ title, excerpt, meta, content }` (mock-post.ts reads it), and
// touches nothing.
//
// The login is `WP_USER` and `WP_APP_PASSWORD`, for example from the
// Keychain:
//
//   WP_USER="$(security find-generic-password -s martincmartin.com-wordpress | sed -n 's/.*"acct"<blob>="\(.*\)"/\1/p')"
//   WP_APP_PASSWORD="$(security find-generic-password -s martincmartin.com-wordpress -w)"
//
// The task's PLAN.md has the reasons.

import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdtempDisposable, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { load } from "@slidev/parser/fs";
import { MARKDOWN } from "../../../addons/article/comment.ts";
import type { FigureBlock, PageBlock } from "../../../addons/article/plan.ts";
import { SCOPE_CLASS } from "../../../addons/article/scope-css.ts";
import { escaped as escapeHtml, pngSize } from "../../../addons/article/static-page.ts";
import { makeGlobe } from "../../../globe/model.ts";
import { markdownPage, partSection, shownSlides } from "../../../watch/article-text.ts";
import { pictureKey } from "../../../watch/article.ts";
import { makeArt } from "../../../watch/art.ts";
import { deckSlides, TALK } from "../../../watch/deck.ts";
import type { DeckSlide } from "../../../watch/deck.ts";
import { frozenDeck, SITE } from "./freeze-deck.ts";

/** The deck as GitHub Pages publishes it: the base of the article text's
 *  relative links (a part's page is `article/<part>/` under it). */
const PUBLISHED_DECK = "https://martincmartin.github.io/slidev-stem/watches/";
/** Each part's post. A link to another part goes to its post once it is
 *  published, and is left out (its text stays) until then: the posts link to
 *  WordPress.com, not to the deck's article pages (the user's decision). */
const PART_POSTS: ReadonlyMap<number, number> = new Map([
  [1, 800],
  [2, 743],
]);
/** The embed build, as GitHub Pages publishes it: it changes with each push
 *  to main. For a part with no frozen copy. */
const PUBLISHED_EMBED = new URL("embed/", PUBLISHED_DECK).href;
/** Each part's frozen copy of the embed build, on the site (freeze-deck.ts),
 *  by its name: its commit's date and hash. A published post's figures depend
 *  on neither GitHub nor later changes. */
const FROZEN_DECKS: ReadonlyMap<number, string> = new Map([[1, "2026-12-08-37c1469470"]]);
/** Jetpack's SEO fields of a post (its "SEO" panel), as the REST API's
 *  `meta` has them. An empty title means the post's own. */
interface SeoMeta {
  /** The browser tab's title and a search result's: the part's
   *  `articleDocumentTitle`. */
  readonly jetpack_seo_html_title: string;
  /** A search result's and a link preview's text: the part's
   *  `articleDescription`. */
  readonly advanced_seo_description: string;
}
/** The category of the talks' posts: `--create` puts a new draft in it. */
const CATEGORY_SLUG = "stem-talks";
/** The palette that the deck uses (its headmatter's `palette-ledger`):
 *  the post's background is its paper. */
const PALETTE_CSS = new URL("../../../../themes/palettes/ledger/palette.css", import.meta.url);

/** The palette's colours that the post uses. */
interface PostColours {
  /** `--palette-background`: the page's paper. */
  readonly paper: string;
  /** `--palette-accent`: a pull quote's emphasis. */
  readonly accent: string;
  /** `--palette-muted`: the contents' title, the "Pause all" line. */
  readonly muted: string;
  /** `--palette-ink`: the "Pause all" button. */
  readonly ink: string;
}

async function paletteColours(): Promise<PostColours> {
  const css = await readFile(PALETTE_CSS, "utf8");
  const colour = (name: string): string => {
    const match = new RegExp(`--palette-${name}:\\s*(#[0-9a-fA-F]{6})\\s*;`).exec(css);
    if (!match?.[1]) throw new Error(`no --palette-${name} in ${PALETTE_CSS.pathname}`);
    return match[1];
  };
  return {
    paper: colour("background"),
    accent: colour("accent"),
    muted: colour("muted"),
    ink: colour("ink"),
  };
}

/** The post's own CSS, as the article page's (views/ArticlePage.vue,
 *  components/ArticleFigure.vue): a figure and a pull quote are wide, up to
 *  the deck's width, and an aside is a sidenote in the right margin on a
 *  wide window, else a box after its paragraph. A pull quote's lines are
 *  each a line, its italics are the accent (components/ArticleQuote.vue),
 *  and a talk's class gives its type (`.script-1714`, as in style.css). The
 *  theme's layout must allow wide blocks (a block theme's "wide width").
 *  The page's background is the palette's paper, on the post's own page
 *  only: a page of one post that has the article's figures. */
function postStyle(colours: PostColours): string {
  return `<style>
body.single:has(.article-wide) { background-color: ${colours.paper}; }
/* the article's type, on the talk's posts only: the text in IBM Plex Sans,
   as the figures' labels are, and the title and headings in Fraunces, as on
   the article page (the house theme). Both are in the site's Font Library. */
body.single:has(.article-wide) .wp-block-post-content { font-family: "IBM Plex Sans", sans-serif; }
body.single:has(.article-wide) :is(.wp-block-post-title, .wp-block-post-content :is(h1, h2, h3, h4)) {
  font-family: Fraunces, serif;
  font-weight: 600;
}
.article-quote { margin-block: 0.4em 0.8em; }
.article-quote > blockquote {
  margin: 0;
  padding: 0;
  border: 0;
  font-size: 2em;
  line-height: 1.3;
  text-align: center;
}
.article-quote > blockquote.script-1714 {
  font-family: Italianno, cursive;
  font-size: 65px;
  font-weight: 400;
  -webkit-text-stroke: 0.7px;
}
.article-quote-line { display: block; }
.article-quote-text :is(em, i) { font-style: normal; color: ${colours.accent}; }
.article-quote-measure .article-quote-line { width: max-content; white-space: nowrap; }
.article-wide {
  max-width: min(980px, var(--wp--style--global--wide-size, 980px)) !important;
  clear: both;
}
/* as the page's figures: at most 80% of the window's height
   (FIGURE_HEIGHT_SHARE), so a tall picture is narrower, not cut off */
.wp-block-image.article-wide img {
  display: block;
  width: auto;
  max-width: 100%;
  max-height: 80vh;
  margin-inline: auto;
}
.article-live-figure { margin-block: 2em; }
.article-motion { font-size: 0.85em; }
/* the palette's colours for the deck's "Pause all figures": a deck frozen
   before its button had a .slidev-layout around it (2026-12-09) sets none
   there, and the line took the blog's colour */
[data-article-pause-all] { --palette-muted: ${colours.muted}; --palette-ink: ${colours.ink}; }
.article-colophon { margin-top: 3em; font-size: 0.75em; }
/* the top of the post: the content has the subtitle, the date and the
   first figure, so the theme's featured image and "Written by" line go */
body.single:has(.article-wide) :is(.wp-block-post-featured-image, .wp-block-group:has(> .wp-block-post-author-name)) {
  display: none;
}
.article-subtitle {
  margin-top: 0.4em;
  font-size: 1.35rem;
  line-height: 1.4;
  font-style: italic;
  color: ${colours.muted};
}
.article-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  font-size: var(--wp--preset--font-size--small, 0.875rem);
  color: ${colours.muted};
}
.article-meta > * { margin: 0 !important; font-weight: inherit; }
/* "Source code" on the right */
.article-meta > p { margin-left: auto !important; padding-left: 1em; }
.article-meta a { color: inherit; }
/* the contents, as the article page's (views/ArticlePage.vue) */
.article-contents { margin: 2em 0; font-size: 0.9em; }
.article-contents-title { margin: 0 0 0.3em; color: ${colours.muted}; }
.article-contents ol { margin: 0; padding-left: 1.2em; list-style: none; }
.article-contents li { margin: 0; }
.article-contents li.article-contents-part { margin-left: -1.2em; margin-top: 0.4em; }
.article-contents a { color: inherit; }
/* :not([hidden]): the deck hides the still when its live figure is there */
.article-figure-box > img:not([hidden]) { display: block; width: 100%; height: auto; }
.article-aside {
  margin: 0 0 1em;
  padding: 0.6em 0.9em;
  border-left: 2px solid currentColor;
  font-size: 0.8em;
  line-height: 1.5;
}
.article-aside > p { margin: 0 0 0.5em; }
.article-aside-title { font-weight: 600; }
@media (width < 1280px) {
  .article-with-asides { display: flex; flex-direction: column; }
  .article-with-asides > .article-prose { order: -1; }
}
@media (min-width: 1280px) {
  .article-aside {
    float: right;
    clear: right;
    width: 250px;
    margin: 0.3em -290px 1em 0;
    padding: 0 0 0 0.9em;
  }
}
</style>`;
}

const USAGE = `usage: node tools/wordpress-draft.ts (--dry-run [--stills URL] | --create | --post ID [--published])
       [--part N] [--deck URL] [--dist DIR]`;

// ---- the blocks ------------------------------------------------------------

/** A block's comment attributes, or nothing. */
function attributes(values: Record<string, unknown>): string {
  const set = Object.fromEntries(
    Object.entries(values).filter(([, value]) => value !== undefined),
  );
  return Object.keys(set).length > 0 ? ` ${JSON.stringify(set)}` : "";
}

function headingBlock(level: number, id: string, text: string): string {
  const tag = `h${String(level)}`;
  return [
    `<!-- wp:heading${attributes({ level: level === 2 ? undefined : level, anchor: id })} -->`,
    `<${tag} class="wp-block-heading" id="${escapeHtml(id)}">${escapeHtml(text)}</${tag}>`,
    "<!-- /wp:heading -->",
  ].join("\n");
}

/** A paragraph block, with a class if `className` is given. */
function paragraphBlock(inner: string, className?: string): string {
  const classAttribute = className === undefined ? "" : ` class="${escapeHtml(className)}"`;
  return [
    `<!-- wp:paragraph${attributes({ className })} -->`,
    `<p${classAttribute}>${inner}</p>`,
    "<!-- /wp:paragraph -->",
  ].join("\n");
}

/** WordPress's "More": a list of posts shows the post up to it. */
const MORE_BLOCK = ["<!-- wp:more -->", "<!--more-->", "<!-- /wp:more -->"].join("\n");

function htmlBlock(html: string): string {
  return ["<!-- wp:html -->", html, "<!-- /wp:html -->"].join("\n");
}

/** A paragraph as a paragraph block; anything else (a table, a list, more
 *  than one paragraph) as an HTML block. */
function proseBlock(html: string): string {
  const match = /^<p>([\s\S]*)<\/p>$/.exec(html.trim());
  const inner = match?.[1];
  return inner !== undefined && !inner.includes("<p>")
    ? paragraphBlock(inner)
    : htmlBlock(html.trim());
}

/** Media that the post shows: an uploaded still. */
interface Media {
  readonly id: number;
  readonly url: string;
}

/** A figure's still as an image block. `figcaption`: its caption's
 *  element, or nothing. */
function imageBlock(figure: FigureBlock, media: Media, figcaption: string): string {
  return [
    `<!-- wp:image${attributes({ id: media.id, sizeSlug: "full", linkDestination: "none", align: "wide", className: "article-wide", anchor: figure.id })} -->`,
    `<figure class="wp-block-image alignwide size-full article-wide" id="${escapeHtml(figure.id)}"><img src="${escapeHtml(media.url)}" alt="${escapeHtml(altOf(figure, ""))}" class="wp-image-${String(media.id)}"/>${figcaption}</figure>`,
    "<!-- /wp:image -->",
  ].join("\n");
}

/** The contents: the page's parts and headings, as links to them. */
function contentsBlock(page: readonly PageBlock[]): string {
  const entries = page
    .flatMap((block) => (block.kind === "part" || block.kind === "heading" ? [block] : []))
    .map(
      (entry) =>
        `<li${entry.kind === "part" ? ' class="article-contents-part"' : ""}><a href="#${escapeHtml(entry.id)}">${escapeHtml(entry.text)}</a></li>`,
    )
    .join("");
  return htmlBlock(
    `<nav class="article-contents" aria-label="Contents"><p class="article-contents-title">Contents</p><ol>${entries}</ol></nav>`,
  );
}

/** A live figure: its box, with its still, which the deck replaces. The
 *  still has its size, so the page keeps its place before the still loads;
 *  and it loads only near the screen if `lazy`, as on the static page. */
function liveBlock(
  figure: FigureBlock,
  still: Media,
  size: StillSize,
  figcaption: string,
  lazy: boolean,
): string {
  const loading = lazy ? ' loading="lazy"' : "";
  return htmlBlock(
    `<figure class="alignwide article-wide article-live-figure" id="${escapeHtml(figure.id)}"><div class="article-figure-box" data-article-figure="${escapeHtml(figure.id)}"><img src="${escapeHtml(still.url)}" alt="${escapeHtml(altOf(figure, "A figure"))}" width="${String(size.width)}" height="${String(size.height)}"${loading} decoding="async"/></div>${figcaption}</figure>`,
  );
}

/** The post's script. It loads the deck from `deck`, for the post's live
 *  figures of part `part`. And it keeps each line of a pull quote on one line: where the widest would not
 *  fit, the quote's type shrinks until it does (components/ArticleQuote.vue).
 *  Without the script, a line that does not fit wraps. */
function postScript(deck: string, part: number): string {
  const script = `<script>
(function () {
  function fitQuote(quote) {
    var lines = quote.querySelectorAll(".article-quote-line");
    var room = quote.clientWidth;
    if (room === 0) return;
    quote.classList.add("article-quote-measure");
    var widest = 0;
    for (var index = 0; index < lines.length; index++) {
      lines[index].style.fontSize = "";
      widest = Math.max(widest, lines[index].getBoundingClientRect().width);
    }
    quote.classList.remove("article-quote-measure");
    var fit = widest > 0 ? Math.min(1, (0.99 * room) / widest) : 1;
    for (var each = 0; each < lines.length; each++) {
      lines[each].style.fontSize = fit + "em";
    }
  }
  var quotes = document.querySelectorAll(".article-quote-text");
  function fitAll() {
    for (var index = 0; index < quotes.length; index++) fitQuote(quotes[index]);
  }
  fitAll();
  if (document.fonts) document.fonts.ready.then(fitAll);
  window.addEventListener("resize", fitAll);

  // THE LOADER: one copy of the deck, for every figure box in the post
  var deck = ${JSON.stringify(deck)};
  if (!document.querySelector("[data-article-figure]")) return;
  fetch(deck + "index.html")
    .then(function (response) {
      if (!response.ok) throw new Error(deck + "index.html: " + response.status);
      return response.text();
    })
    .then(function (html) {
      var page = new DOMParser().parseFromString(html, "text/html");
      var script = page.querySelector('script[type="module"][src]');
      if (!script) throw new Error("no module script in " + deck + "index.html");
      var styles = [];
      page.querySelectorAll('link[rel="stylesheet"][href]').forEach(function (link) {
        styles.push(new URL(link.getAttribute("href"), deck).href);
      });
      // the modules that the deck's script imports, fetched beside it, not
      // after it
      page.querySelectorAll('link[rel="modulepreload"][href]').forEach(function (link) {
        var preload = document.createElement("link");
        preload.rel = "modulepreload";
        preload.crossOrigin = "anonymous";
        preload.href = new URL(link.getAttribute("href"), deck).href;
        document.head.appendChild(preload);
      });
      var app = document.createElement("div");
      app.id = "app";
      app.hidden = true;
      app.className = ${JSON.stringify(SCOPE_CLASS)} + " " + page.documentElement.className;
      app.setAttribute("data-article-part", ${JSON.stringify(String(part))});
      app.setAttribute("data-article-styles", styles.join(" "));
      document.body.appendChild(app);
      var module = document.createElement("script");
      module.type = "module";
      module.crossOrigin = "anonymous";
      module.src = new URL(script.getAttribute("src"), deck).href;
      document.head.appendChild(module);
    })
    .catch(function (error) {
      console.error("the article's figures:", error);
    });
})();
</script>`;
  // WordPress writes each "&" in a post as "&#038;", in a script too: "&&"
  // becomes a syntax error, and no figure goes live
  if (script.includes("&")) throw new Error("the post's script has an \"&\": WordPress would break it");
  return htmlBlock(script);
}

// ---- the page --------------------------------------------------------------

/** Whether a figure is live: it plays, has steps, or shows the watch. A
 *  story map (art of the globe alone, at one step) is a still: it does not
 *  move. */
function isLive(figure: FigureBlock, slides: readonly DeckSlide[]): boolean {
  if (figure.play || figure.steps.length > 1) return true;
  const frontmatter = slideOf(figure, slides)?.frontmatter ?? {};
  const art = frontmatter["art"];
  if (Array.isArray(art) && art.every((piece) => piece === "globe")) return false;
  return figure.steps.some((clicks) => pictureKey(frontmatter, clicks) !== null);
}

/** A figure's slide: its number counts the shown slides only. */
function slideOf(figure: FigureBlock, slides: readonly DeckSlide[]): DeckSlide | undefined {
  return shownSlides(slides)[figure.slide - 1];
}

/** What a figure draws, as a deck sees it: its slide, its steps, whether it
 *  plays, its step captions and its alt text (the live figure's label), and
 *  its slide's frontmatter but the article's keys (which change the text,
 *  not the figure). */
function drawing(figure: FigureBlock, slides: readonly DeckSlide[]): string {
  const frontmatter = Object.entries(slideOf(figure, slides)?.frontmatter ?? {}).filter(
    ([key]) => !key.startsWith("article"),
  );
  return JSON.stringify({
    slide: figure.slide,
    steps: figure.steps,
    play: figure.play,
    captions: figure.captions,
    alt: figure.alt,
    frontmatter,
  });
}

/** The ids of the figures in `now` that the deck of `then` draws otherwise,
 *  or not at all. */
function figureDrift(now: readonly FigureBlock[], nowSlides: readonly DeckSlide[], then: readonly FigureBlock[], thenSlides: readonly DeckSlide[]): string[] {
  const thenById = new Map(then.map((figure) => [figure.id, figure]));
  return now.flatMap((figure) => {
    const old = thenById.get(figure.id);
    return old && drawing(old, thenSlides) === drawing(figure, nowSlides) ? [] : [figure.id];
  });
}

/** The slides of slides.md at `commit`. */
async function slidesAt(commit: string): Promise<DeckSlide[]> {
  await using dir = await mkdtempDisposable(join(tmpdir(), "wordpress-draft-slides-"));
  const markdown = execFileSync("git", ["show", `${commit}:./slides.md`], { cwd: TALK });
  await writeFile(join(dir.path, "slides.md"), markdown);
  return await deckSlides(dir.path);
}

/** The line under the subtitle: "December 8, 2026, in STEM Talks" on the
 *  left, which WordPress draws (its Date and Categories blocks, in the
 *  post's content: the post's own date and category), and "Source code" on
 *  the right. */
function metaBlock(source: string | null): string {
  const link =
    source === null
      ? ""
      : `\n\n${paragraphBlock(`<a href="${escapeHtml(source)}">Source code</a>`)}`;
  return `<!-- wp:group {"className":"article-meta"} -->\n<div class="wp-block-group article-meta"><!-- wp:post-date /-->\n\n<!-- wp:post-terms {"term":"category","prefix":", in "} /-->${link}</div>\n<!-- /wp:group -->`;
}

/** The talk's source code: the headmatter's `articleSource`, or `null`.
 *  Not the first slide's frontmatter in `deckSlides()`: there, the first
 *  slide is the cover, and the headmatter (a block with no content) is not
 *  a slide. */
async function articleSource(): Promise<string | null> {
  const deck = await load({ roots: [TALK], userRoot: TALK, allowedRoots: [TALK] }, `${TALK}/slides.md`);
  const value: unknown = deck.headmatter["articleSource"];
  return typeof value === "string" ? value : null;
}

/** HTML's text, with the entities that `escapeHtml` and the Markdown
 *  renderer write as characters. */
function unescapeHtml(html: string): string {
  return html
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&amp;", "&");
}

/** A figure's alt text, as plain text on one line, as an attribute needs
 *  it: its Markdown (`_stud_`) rendered, and the tags dropped, so that a
 *  screen reader does not read the marks. */
function altOf(figure: FigureBlock, fallback: string): string {
  if (figure.alt === null) return fallback;
  const text = unescapeHtml(MARKDOWN.renderInline(figure.alt).replaceAll(/<[^>]*>/g, ""));
  return text.replaceAll(/\s+/g, " ").trim();
}

/** `html` with each relative link resolved: to an anchor in the post, if
 *  it is in part `part`; to another part's post, if `postOf` gives one;
 *  else the link goes and its text stays. A relative link to anything but a
 *  part's page is an error. */
function withLinks(html: string, part: number, postOf: (part: number) => string | null): string {
  const pageUrl = new URL(`article/${String(part)}/`, PUBLISHED_DECK);
  return html.replaceAll(
    /<a href="([^"]*)"([^>]*)>([\s\S]*?)<\/a>/g,
    (whole, href: string, rest: string, text: string) => {
      if (/^[a-z][a-z0-9+.-]*:/i.test(href)) return whole;
      const target = new URL(href, pageUrl);
      if (target.pathname === pageUrl.pathname) {
        return `<a href="${target.hash || "#"}"${rest}>${text}</a>`;
      }
      const other = /\/article\/(\d+)\/$/.exec(target.pathname);
      if (!other) throw new Error(`a link to ${target.href}: not a part of the article`);
      const post = postOf(Number(other[1]));
      return post === null ? text : `<a href="${escapeHtml(post + target.hash)}"${rest}>${text}</a>`;
    },
  );
}

/** A still's size, in px. */
interface StillSize {
  readonly width: number;
  readonly height: number;
}

/** What the post needs of each figure: whether it is live, and its still,
 *  in the media library, and its size. */
interface FigureHandling {
  readonly kind: "live" | "image";
  readonly media: Media;
  readonly size: StillSize;
}

/** The post's title and content, as blocks: its links go to the published
 *  deck, and its live figures are drawn by the embed build at `figureDeck`. */
function postContent(
  page: readonly PageBlock[],
  part: number,
  figureDeck: string,
  colours: PostColours,
  handlingOf: (figure: FigureBlock) => FigureHandling,
  source: string | null,
  postOf: (part: number) => string | null,
): { title: string; content: string } {
  const render = (markdown: string): string => withLinks(MARKDOWN.render(markdown), part, postOf);
  const renderInline = (markdown: string): string =>
    withLinks(MARKDOWN.renderInline(markdown), part, postOf);
  const headingLevel = page.some((block) => block.kind === "part") ? 3 : 2;
  let title = "";
  const blocks: string[] = [htmlBlock(postStyle(colours))];
  // the first figure goes under the title, the subtitle and the date (the
  // featured image's still)
  const leadAt = page.findIndex((block) => block.kind === "figure");
  const lead = page[leadAt];
  const figureAt = (index: number, figure: FigureBlock): string => {
    const next = page[index + 1];
    const figcaption =
      next?.kind === "credit"
        ? `<figcaption class="wp-element-caption">${renderInline(next.text)}</figcaption>`
        : "";
    const handling = handlingOf(figure);
    return handling.kind === "live"
      ? liveBlock(figure, handling.media, handling.size, figcaption, index !== leadAt)
      : imageBlock(figure, handling.media, figcaption);
  };
  // the contents go before the first heading, as on the article page
  const contentsAt = page.findIndex((block) => block.kind === "part" || block.kind === "heading");
  // "More" after the first paragraph, or before the contents if no paragraph
  // comes first
  const firstProse = page.findIndex((block) => block.kind === "prose");
  const moreAfter = firstProse !== -1 && (contentsAt === -1 || firstProse < contentsAt) ? firstProse : contentsAt - 1;
  for (const [index, block] of page.entries()) {
    if (index === contentsAt) blocks.push(contentsBlock(page));
    switch (block.kind) {
      case "title": {
        title = block.text;
        // no series line ("Springs, Scurvy, and Style · PART 1"): under the
        // post's title it read as a subtitle of it (the user's decision)
        if (block.subtitle) {
          blocks.push(paragraphBlock(escapeHtml(block.subtitle), "article-subtitle"));
        }
        blocks.push(metaBlock(source));
        if (lead?.kind === "figure") blocks.push(figureAt(leadAt, lead));
        // the deck puts "Pause all figures" here (WCAG 2.2.2)
        blocks.push(htmlBlock('<p class="article-motion" data-article-pause-all></p>'));
        break;
      }
      case "part":
        blocks.push(headingBlock(2, block.id, block.text));
        break;
      case "heading":
        blocks.push(headingBlock(headingLevel, block.id, block.text));
        if (block.history) {
          blocks.push(paragraphBlock(`<strong>${escapeHtml(block.history)}</strong>`));
        }
        break;
      case "prose": {
        if (block.asides.length === 0) {
          blocks.push(proseBlock(render(block.text)));
          break;
        }
        // the asides first, so that they float beside their paragraph: a
        // float goes only down the page. A narrow window shows the
        // paragraph first (postStyle).
        const asides = block.asides
          .map(
            (aside) =>
              `<aside class="article-aside"><p class="article-aside-title">${renderInline(aside.title)}</p>${render(aside.text)}</aside>`,
          )
          .join("");
        blocks.push(
          htmlBlock(
            `<div class="article-with-asides">${asides}<div class="article-prose">${render(block.text)}</div></div>`,
          ),
        );
        break;
      }
      case "credit":
        // a credit right after its figure is the figure's caption
        if (page[index - 1]?.kind !== "figure") {
          blocks.push(paragraphBlock(`<small>${renderInline(block.text)}</small>`));
        }
        break;
      case "quote": {
        const classes = ["article-quote-text", ...block.classes].join(" ");
        const lines = block.lines
          .map((line) => `<span class="article-quote-line">${renderInline(line)}</span>`)
          .join("");
        blocks.push(
          htmlBlock(
            `<figure class="alignwide article-wide article-quote"><blockquote class="${escapeHtml(classes)}">${lines}</blockquote></figure>`,
          ),
        );
        break;
      }
      case "figure":
        if (index !== leadAt) blocks.push(figureAt(index, block));
        break;
    }
    if (index === moreAfter) blocks.push(MORE_BLOCK);
  }
  // last, small: the licences of the third-party code that the post runs
  // (the embed build's)
  blocks.push(
    htmlBlock(
      `<p class="article-colophon"><a href="${escapeHtml(new URL("licenses.txt", figureDeck).href)}">Third-party licenses</a></p>`,
    ),
  );
  blocks.push(postScript(figureDeck, part));
  return { title, content: blocks.join("\n\n") };
}

// ---- the site --------------------------------------------------------------

/** A user name and its application password. */
interface Login {
  readonly user: string;
  readonly password: string;
}

/** The site's REST API, logged in as `login`. */
class Site {
  readonly #authorization: string;

  constructor(login: Login) {
    this.#authorization = `Basic ${Buffer.from(`${login.user}:${login.password}`).toString("base64")}`;
  }

  /** The JSON that `path` answers, or an error with the answer's text. */
  async request(path: string, init: RequestInit = {}): Promise<unknown> {
    const headers = new Headers(init.headers);
    headers.set("Authorization", this.#authorization);
    const response = await fetch(`${SITE}/wp-json${path}`, { ...init, headers });
    const text = await response.text();
    if (!response.ok) {
      throw new Error(`${init.method ?? "GET"} ${path}: HTTP ${String(response.status)}: ${text.slice(0, 500)}`);
    }
    return JSON.parse(text) as unknown;
  }

  async json(path: string, method: string, body: unknown): Promise<unknown> {
    return this.request(path, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  }
}

function mediaOf(value: unknown): Media {
  if (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    typeof value.id === "number" &&
    "source_url" in value &&
    typeof value.source_url === "string"
  ) {
    return { id: value.id, url: value.source_url };
  }
  throw new Error(`not a media item: ${JSON.stringify(value).slice(0, 200)}`);
}

/** The still in the media library: found by its name, which has a hash of
 *  its bytes, or uploaded, with its alt text. */
async function uploadedStill(
  site: Site,
  name: string,
  bytes: Uint8Array,
  alt: string,
): Promise<Media> {
  const found = await site.request(`/wp/v2/media?slug=${encodeURIComponent(name)}`);
  if (Array.isArray(found) && found.length > 0) return mediaOf(found[0]);
  const media = mediaOf(
    await site.request("/wp/v2/media", {
      method: "POST",
      headers: {
        "Content-Type": "image/png",
        "Content-Disposition": `attachment; filename="${name}.png"`,
      },
      body: new Blob([new Uint8Array(bytes)], { type: "image/png" }),
    }),
  );
  await site.json(`/wp/v2/media/${String(media.id)}`, "POST", { alt_text: alt });
  return media;
}

function statusOf(value: unknown): string {
  if (typeof value === "object" && value !== null && "status" in value) {
    return String(value.status);
  }
  throw new Error("the post has no status");
}

/** The address of each other part's post that is published. */
async function publishedParts(site: Site, part: number): Promise<Map<number, string>> {
  const found = new Map<number, string>();
  for (const [other, id] of PART_POSTS) {
    if (other === part) continue;
    const post: unknown = await site.request(`/wp/v2/posts/${String(id)}?context=edit&_fields=status,link`);
    if (statusOf(post) !== "publish") continue;
    if (typeof post === "object" && post !== null && "link" in post && typeof post.link === "string") {
      found.set(other, post.link);
    } else {
      throw new Error(`post ${String(id)} has no link`);
    }
  }
  return found;
}

function idOf(value: unknown): number {
  if (typeof value === "object" && value !== null && "id" in value && typeof value.id === "number") {
    return value.id;
  }
  throw new Error("the answer has no id");
}

// ---- the command -----------------------------------------------------------

/** The login: `WP_USER` and `WP_APP_PASSWORD`. */
function siteLogin(): Login {
  const user = process.env["WP_USER"];
  const password = process.env["WP_APP_PASSWORD"];
  if (!user || !password) throw new Error("set WP_USER and WP_APP_PASSWORD (the header says how)");
  return { user, password };
}

async function main(): Promise<void> {
  const { values, positionals } = parseArgs({
    options: {
      "dry-run": { type: "boolean", default: false },
      create: { type: "boolean", default: false },
      post: { type: "string" },
      published: { type: "boolean", default: false },
      part: { type: "string", default: "1" },
      deck: { type: "string" },
      stills: { type: "string" },
      dist: { type: "string", default: "dist" },
    },
    allowPositionals: true,
  });
  const modes = [values["dry-run"], values.create, values.post !== undefined].filter(Boolean);
  const part = Number(values.part);
  if (
    positionals.length > 0 ||
    modes.length !== 1 ||
    !Number.isInteger(part) ||
    part < 1 ||
    (values.stills !== undefined && !values["dry-run"]) ||
    (values.published && values.post === undefined)
  ) {
    console.error(USAGE);
    process.exitCode = 2;
    return;
  }

  const slides = await deckSlides();
  const watch = makeArt(makeGlobe).art;
  const pageOf = (deck: readonly DeckSlide[]): PageBlock[] =>
    markdownPage(deck, watch, { kind: "part", number: part });
  const figuresOf = (blocks: readonly PageBlock[]): FigureBlock[] =>
    blocks.filter((block): block is FigureBlock => block.kind === "figure");
  const page = pageOf(slides);
  const figures = figuresOf(page);
  // the excerpt and Jetpack's SEO fields, from the part's section slide, as
  // the article page's head has them
  const section = partSection(slides, watch, part);
  const excerpt = section?.description ?? null;
  if (excerpt === null) throw new Error(`part ${String(part)} has no articleDescription: the post's excerpt`);
  const meta: SeoMeta = {
    jetpack_seo_html_title: section?.documentTitle ?? "",
    advanced_seo_description: excerpt,
  };

  const frozenName = values.deck === undefined ? FROZEN_DECKS.get(part) : undefined;
  const frozen = frozenName === undefined ? null : frozenDeck(frozenName);
  const chosen = values.deck ?? frozen?.url ?? PUBLISHED_EMBED;
  const deck = chosen.endsWith("/") ? chosen : `${chosen}/`;
  if (frozen) {
    const thenSlides = await slidesAt(frozen.commit);
    const then = figuresOf(pageOf(thenSlides));
    const drift = figureDrift(figures, slides, then, thenSlides);
    if (drift.length > 0) {
      throw new Error(
        `the frozen deck (${frozen.commit}) draws these figures otherwise, or not at all: ${drift.join(", ")}. Freeze a new copy (freeze-deck.ts), and name it in FROZEN_DECKS.`,
      );
    }
  }

  const site = values["dry-run"] ? null : new Site(siteLogin());

  const handling = new Map<FigureBlock, FigureHandling>();
  for (const figure of figures) {
    const path = join(values.dist, "article", String(part), "figures", `${figure.id}.png`);
    const bytes = new Uint8Array(await readFile(path));
    const hash = createHash("sha256").update(bytes).digest("hex").slice(0, 10);
    const name = `watches-${figure.id}-${hash}`;
    const stillUrl =
      values.stills === undefined
        ? `(upload ${path})`
        : new URL(`article/${String(part)}/figures/${figure.id}.png`, values.stills).href;
    handling.set(figure, {
      kind: isLive(figure, slides) ? "live" : "image",
      size: pngSize(bytes, path),
      media: site
        ? await uploadedStill(site, name, bytes, altOf(figure, ""))
        : { id: 0, url: stillUrl },
    });
  }

  const handlingOf = (figure: FigureBlock): FigureHandling => {
    const each = handling.get(figure);
    if (!each) throw new Error(`no handling for figure ${figure.id}`);
    return each;
  };
  const featured = figures[0] ?? null;
  const published = site ? await publishedParts(site, part) : new Map<number, string>();
  const { title, content } = postContent(
    page,
    part,
    deck,
    await paletteColours(),
    handlingOf,
    await articleSource(),
    (other) => published.get(other) ?? null,
  );
  const featuredMedia = featured ? handlingOf(featured).media.id : 0;

  const live = [...handling.values()].filter((each) => each.kind === "live").length;
  console.error(
    `${String(figures.length)} figures: ${String(live)} live, ${String(figures.length - live)} images; featured: ${featured?.id ?? "none"}`,
  );
  if (!site) {
    console.log(JSON.stringify({ title, excerpt, meta, content }));
    return;
  }
  if (values.create) {
    const found = await site.request(`/wp/v2/categories?slug=${CATEGORY_SLUG}`);
    const category = Array.isArray(found) && found.length > 0 ? idOf(found[0]) : null;
    if (category === null) throw new Error(`no category "${CATEGORY_SLUG}" on the site`);
    const id = idOf(
      await site.json("/wp/v2/posts", "POST", {
        title,
        content,
        status: "draft",
        excerpt,
        meta,
        featured_media: featuredMedia,
        categories: [category],
      }),
    );
    console.log(`created draft ${String(id)}: ${SITE}/?p=${String(id)}&preview=true`);
    return;
  }
  const id = Number(values.post);
  const status = statusOf(await site.request(`/wp/v2/posts/${String(id)}?context=edit`));
  const allowed = values.published ? ["draft", "publish"] : ["draft"];
  if (!allowed.includes(status)) {
    throw new Error(
      `post ${String(id)} is "${status}", not ${allowed.join(" or ")}: not changed${values.published ? "" : " (--published: a published post too)"}`,
    );
  }
  await site.json(`/wp/v2/posts/${String(id)}`, "POST", { content, excerpt, meta, featured_media: featuredMedia });
  console.log(`updated ${status === "draft" ? "draft" : "published post"} ${String(id)}: ${SITE}/?p=${String(id)}${status === "draft" ? "&preview=true" : ""}`);
}

if (import.meta.main) {
  await main();
}
