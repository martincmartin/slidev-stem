// The post: a part of the article as WordPress blocks, with the post's own
// CSS. The one layout of the article (../../tasks/2026-12-09-one-format/):
// the post's tool writes it to the blog (../../wordpress/draft.ts), and the
// dev server shows it (views/ArticlePage.vue, ./dev-post.ts). It takes the
// page model with its text in HTML (./render.ts), so it needs no Markdown
// renderer, and runs in Node and in the browser. The deck draws each live
// figure into its box (`[data-article-figure]`).
import type { FigureBlock, PageBlock } from "./plan.ts";
import { SCOPE_CLASS } from "./scope-css.ts";

/** `text` safe in an attribute's quotes, or in an element's text. */
export function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

/** The palette's colours that the post uses. */
export interface PostColours {
  /** `--palette-background`: the page's paper. */
  readonly paper: string;
  /** `--palette-accent`: a pull quote's emphasis. */
  readonly accent: string;
  /** `--palette-muted`: the contents' title, the "Pause all" line. */
  readonly muted: string;
}

/** The deck as GitHub Pages publishes it: the base of the article text's
 *  relative links (a part's address is `article/<part>/` under it). */
export const PUBLISHED_DECK =
  "https://martincmartin.github.io/slidev-stem/watches/";
/** The embed build, as GitHub Pages publishes it: it changes with each push
 *  to main. For a part with no frozen copy. */
export const PUBLISHED_EMBED = new URL("embed/", PUBLISHED_DECK).href;

/** The part of the window's height that a figure may take: a live figure
 *  (views/ArticlePage.vue), and an image block's still in the post's CSS,
 *  the same size. */
export const FIGURE_HEIGHT_SHARE = 0.8;

/** CSS px (96 to the inch): the column on paper, and the largest figure in
 *  it. The column fits Letter and A4 paper inside every browser's default
 *  margins, so no browser shrinks the page or cuts it off. A figure takes
 *  less than half of a page's height, so a page holds it and some text.
 *  The post's print style (`postStyle`) and a live figure's print scale
 *  (components/ArticleFigure.vue): a print runs no script, so both are set
 *  before it (docs/article.md, "Print"). */
export const PRINT_FIGURE = { width: 624, height: 432 } as const;

/** The post's own CSS: a figure and a pull quote are wide, up to the
 *  deck's width (980 px), and an aside is a sidenote in the right margin on
 *  a wide window, else a box after its paragraph. A pull quote's lines are
 *  each a line (`postScript` fits them), its italics are the accent, and a
 *  talk's class gives its type (`.script-1714`, as in style.css). The
 *  theme's layout must allow wide blocks (a block theme's "wide width").
 *  The page's background is the palette's paper, on the post's own page
 *  only: a page of one post that has the article's figures. */
export function postStyle(colours: PostColours): string {
  return `<style>
body.single:has(.article-wide) { background-color: ${colours.paper}; }
/* the article's type, on the talk's posts only: the text in IBM Plex Sans,
   as the figures' labels are, and the title and headings in Fraunces, as in
   the house theme. Both are in the site's Font Library. */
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
/* as a live figure (FIGURE_HEIGHT_SHARE): at most a share of the window's
   height, so a tall picture is narrower, not cut off */
.wp-block-image.article-wide img {
  display: block;
  width: auto;
  max-width: 100%;
  max-height: ${String(FIGURE_HEIGHT_SHARE * 100)}vh;
  margin-inline: auto;
}
.article-live-figure { margin-block: 2em; }
/* "Pause all figures": the deck draws its button here, and puts its own
   scope on the line, so the deck's reset (\`p { margin: 0 }\`, scoped) reaches
   it too: two classes, to win over it */
.wp-block-post-content .article-motion { margin: 0.4em 0 1.6em; font-size: 0.85em; }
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
/* the contents */
.article-contents { margin: 2em 0; font-size: 0.9em; }
.article-contents-title { margin: 0 0 0.3em; color: ${colours.muted}; }
.article-contents ol { margin: 0; padding-left: 1.2em; list-style: none; }
/* a line apart that keeps each link a target of WCAG 2.5.8: the theme's
   1.4 put them 23 px apart, and the link is 22 px tall */
.article-contents li { margin: 0; line-height: 1.6; }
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
/* On paper, on the talk's posts only: the post in a column of
   PRINT_FIGURE's width, in a book's type sizes, each figure whole on one
   page, and without the site's header, footer, comments and other posts,
   or the line of "Pause all figures" */
@media print {
  body.single:has(.article-wide) {
    --wp--style--global--content-size: ${String(PRINT_FIGURE.width)}px;
    --wp--style--global--wide-size: ${String(PRINT_FIGURE.width)}px;
    --wp--style--root--padding-left: 0px;
    --wp--style--root--padding-right: 0px;
    font-size: 11pt;
    border-block: 0;
  }
  /* nothing after the post's last line: the theme's padding there (a style
     attribute, so !important) made a page of its own, empty, when the last
     line ended near a page's end */
  body.single:has(.article-wide) main > .wp-block-group {
    padding-bottom: 0 !important;
  }
  body.single:has(.article-wide) :is(
    header.wp-block-template-part,
    footer.wp-block-template-part,
    .wp-block-post-content ~ *,
    main > :has(.wp-block-query),
    .article-motion
  ) {
    display: none;
  }
  body.single:has(.article-wide) .wp-block-post-title { font-size: 22pt; }
  body.single:has(.article-wide) .wp-block-post-content h2 { font-size: 15pt; }
  body.single:has(.article-wide) .wp-block-post-content :is(h3, h4) { font-size: 12.5pt; }
  .article-subtitle { font-size: 13pt; }
  .article-quote > blockquote { font-size: 1.6em; }
  .article-quote > blockquote.script-1714 { font-size: 2.6em; }
  :is(.article-live-figure, .wp-block-image.article-wide) { break-inside: avoid; }
  .wp-block-image.article-wide img { max-height: ${String(PRINT_FIGURE.height)}px; }
  :is(.wp-block-post-content h2, .wp-block-post-content h3) { break-after: avoid; }
}
</style>`;
}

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
  const classAttribute =
    className === undefined ? "" : ` class="${escapeHtml(className)}"`;
  return [
    `<!-- wp:paragraph${attributes({ className })} -->`,
    `<p${classAttribute}>${inner}</p>`,
    "<!-- /wp:paragraph -->",
  ].join("\n");
}

/** WordPress's "More": a list of posts shows the post up to it. */
const MORE_BLOCK = [
  "<!-- wp:more -->",
  "<!--more-->",
  "<!-- /wp:more -->",
].join("\n");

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
export interface Media {
  readonly id: number;
  readonly url: string;
}

/** A figure's still as an image block. `figcaption`: its caption's
 *  element, or nothing. */
function imageBlock(
  figure: FigureBlock,
  media: Media,
  figcaption: string,
): string {
  return [
    `<!-- wp:image${attributes({ id: media.id, sizeSlug: "full", linkDestination: "none", align: "wide", className: "article-wide", anchor: figure.id })} -->`,
    `<figure class="wp-block-image alignwide size-full article-wide" id="${escapeHtml(figure.id)}"><img src="${escapeHtml(media.url)}" alt="${escapeHtml(altOf(figure, ""))}" class="wp-image-${String(media.id)}"/>${figcaption}</figure>`,
    "<!-- /wp:image -->",
  ].join("\n");
}

/** The contents: the page's parts and headings, as links to them. */
function contentsBlock(page: readonly PageBlock[]): string {
  const entries = page
    .flatMap((block) =>
      block.kind === "part" || block.kind === "heading" ? [block] : [],
    )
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
 *  and it loads only near the screen if `lazy`: a reader with JavaScript
 *  gets the live figure. */
function liveBlock(
  figure: FigureBlock,
  { media, size }: FigureHandling,
  figcaption: string,
  lazy: boolean,
): string {
  const loading = lazy ? ' loading="lazy"' : "";
  return htmlBlock(
    `<figure class="alignwide article-wide article-live-figure" id="${escapeHtml(figure.id)}"><div class="article-figure-box" data-article-figure="${escapeHtml(figure.id)}"><img src="${escapeHtml(media.url)}" alt="${escapeHtml(altOf(figure, "A figure"))}" width="${String(size.width)}" height="${String(size.height)}"${loading} decoding="async"/></div>${figcaption}</figure>`,
  );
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

/** A figure's alt text, or `fallback`. */
function altOf(figure: FigureBlock, fallback: string): string {
  return figure.alt ?? fallback;
}

/** `html` with each relative link resolved against `pageUrl`, the
 *  address of a part's page (`article/<part>/`): to an anchor in the post,
 *  if it is in that part; to another part's post, if `postOf` gives one;
 *  else the link goes and its text stays. A relative link to anything but a
 *  part's page is an error. */
function withLinks(
  html: string,
  pageUrl: URL,
  postOf: (part: number) => string | null,
): string {
  return html.replaceAll(
    /<a href="([^"]*)"([^>]*)>([\s\S]*?)<\/a>/g,
    (whole, href: string, rest: string, text: string) => {
      if (/^[a-z][a-z0-9+.-]*:/i.test(href)) return whole;
      const target = new URL(href, pageUrl);
      if (target.pathname === pageUrl.pathname) {
        return `<a href="${target.hash || "#"}"${rest}>${text}</a>`;
      }
      const other = /\/article\/(\d+)\/$/.exec(target.pathname);
      if (!other)
        throw new Error(`a link to ${target.href}: not a part of the article`);
      const post = postOf(Number(other[1]));
      return post === null
        ? text
        : `<a href="${escapeHtml(post + target.hash)}"${rest}>${text}</a>`;
    },
  );
}

/** A still's size, in px. */
export interface StillSize {
  readonly width: number;
  readonly height: number;
}

/** What the post needs of each figure: whether it is live, and its still,
 *  in the media library, and its size. */
export interface FigureHandling {
  readonly kind: "live" | "image";
  readonly media: Media;
  readonly size: StillSize;
}

/** What a post needs besides its page. */
export interface PostOptions {
  /** The part, from 1. */
  readonly part: number;
  /** The deck that has the part's page (`article/<part>/`): the article
   *  text's relative links (`../2/`) are relative to that page. */
  readonly deck: string;
  readonly colours: PostColours;
  readonly handlingOf: (figure: FigureBlock) => FigureHandling;
  /** The talk's source code (`articleSource`), or `null`. */
  readonly source: string | null;
  /** Another part's post (its `articlePost`), or `null` if it has none. */
  readonly postOf: (part: number) => string | null;
  /** The embed build that the post's script loads (`postScript`): the
   *  third-party licences of its code are in its `licenses.txt`. */
  readonly embed: string;
}

/** The post's title and content, as blocks, for `page`: a part's page, with
 *  its text in HTML. */
export function postContent(
  page: readonly PageBlock[],
  { part, deck, colours, handlingOf, source, postOf, embed }: PostOptions,
): { title: string; content: string } {
  const pageUrl = new URL(`article/${String(part)}/`, deck);
  const links = (html: string): string => withLinks(html, pageUrl, postOf);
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
        ? `<figcaption class="wp-element-caption">${links(next.text)}</figcaption>`
        : "";
    const handling = handlingOf(figure);
    return handling.kind === "live"
      ? liveBlock(figure, handling, figcaption, index !== leadAt)
      : imageBlock(figure, handling.media, figcaption);
  };
  // the contents go before the first heading
  const contentsAt = page.findIndex(
    (block) => block.kind === "part" || block.kind === "heading",
  );
  // "More" after the first paragraph, or before the contents if no paragraph
  // comes first
  const firstProse = page.findIndex((block) => block.kind === "prose");
  const moreAfter =
    firstProse !== -1 && (contentsAt === -1 || firstProse < contentsAt)
      ? firstProse
      : contentsAt - 1;
  for (const [index, block] of page.entries()) {
    if (index === contentsAt) blocks.push(contentsBlock(page));
    switch (block.kind) {
      case "title": {
        title = block.text;
        // no series line ("Springs, Scurvy, and Style · PART 1"): under the
        // post's title it read as a subtitle of it (the user's decision)
        if (block.subtitle) {
          blocks.push(
            paragraphBlock(escapeHtml(block.subtitle), "article-subtitle"),
          );
        }
        blocks.push(metaBlock(source));
        if (lead?.kind === "figure") blocks.push(figureAt(leadAt, lead));
        // the deck puts "Pause all figures" here (WCAG 2.2.2)
        blocks.push(
          htmlBlock('<p class="article-motion" data-article-pause-all></p>'),
        );
        break;
      }
      case "part":
        blocks.push(headingBlock(2, block.id, block.text));
        break;
      case "heading":
        blocks.push(headingBlock(headingLevel, block.id, block.text));
        if (block.history) {
          blocks.push(
            paragraphBlock(`<strong>${escapeHtml(block.history)}</strong>`),
          );
        }
        break;
      case "prose": {
        if (block.asides.length === 0) {
          blocks.push(proseBlock(links(block.text)));
          break;
        }
        // the asides first, so that they float beside their paragraph: a
        // float goes only down the page. A narrow window shows the
        // paragraph first (postStyle).
        const asides = block.asides
          .map(
            (aside) =>
              `<aside class="article-aside"><p class="article-aside-title">${links(aside.title)}</p>${links(aside.text)}</aside>`,
          )
          .join("");
        blocks.push(
          htmlBlock(
            `<div class="article-with-asides">${asides}<div class="article-prose">${links(block.text)}</div></div>`,
          ),
        );
        break;
      }
      case "credit":
        // a credit right after its figure is the figure's caption
        if (page[index - 1]?.kind !== "figure") {
          blocks.push(paragraphBlock(`<small>${links(block.text)}</small>`));
        }
        break;
      case "quote": {
        const classes = ["article-quote-text", ...block.classes].join(" ");
        const lines = block.lines
          .map(
            (line) => `<span class="article-quote-line">${links(line)}</span>`,
          )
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
      `<p class="article-colophon"><a href="${escapeHtml(new URL("licenses.txt", embed).href)}">Third-party licenses</a></p>`,
    ),
  );
  return { title, content: blocks.join("\n\n") };
}

/** The category of the talks' posts, as the post's line shows it. */
const POST_CATEGORY = "STEM Talks";

/** A still that shows nothing, for a page whose figures are all live (the
 *  dev server's post page, the local posts): a transparent GIF of 1 px, at
 *  the slide's size. */
export const PLACEHOLDER_STILL: FigureHandling = {
  kind: "live",
  media: {
    id: 0,
    url: "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",
  },
  size: { width: 980, height: 552 },
};

/** `date` as the post's line shows it: "December 9, 2026". */
function postDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

/** `content` with stand-ins for the blocks that WordPress draws on its
 *  server: the date (`date`) and the category. For a copy of the post that
 *  WordPress does not serve. */
export function withServerBlocks(content: string, date: Date): string {
  return content
    .replace(
      /<!-- wp:post-date \/-->/,
      `<div class="wp-block-post-date"><time>${escapeHtml(postDate(date))}</time></div>`,
    )
    .replace(
      /<!-- wp:post-terms \{[^}]*"prefix":"([^"]*)"\} \/-->/,
      (_whole, prefix: string) =>
        `<div class="taxonomy-category wp-block-post-terms"><span class="wp-block-post-terms__prefix">${prefix}</span><a href="#" rel="tag">${escapeHtml(POST_CATEGORY)}</a></div>`,
    );
}

/** The fit of the pull quotes in `root`, as the post's script and the dev
 *  server's post page run it: each line of a quote on one line, and where
 *  the widest would not fit, the quote's type shrinks until it does. The
 *  post's script has its source (`postScript`), so it uses no other name,
 *  and no syntax that Node's type stripping does not erase. */
export function fitQuotes(root: ParentNode): void {
  for (const quote of root.querySelectorAll<HTMLElement>(
    ".article-quote-text",
  )) {
    const lines = quote.querySelectorAll<HTMLElement>(".article-quote-line");
    const room = quote.clientWidth;
    if (room === 0) continue;
    quote.classList.add("article-quote-measure");
    let widest = 0;
    for (const line of lines) {
      line.style.fontSize = "";
      widest = Math.max(widest, line.getBoundingClientRect().width);
    }
    quote.classList.remove("article-quote-measure");
    const fit = widest > 0 ? Math.min(1, (0.99 * room) / widest) : 1;
    for (const line of lines) line.style.fontSize = `${String(fit)}em`;
  }
}

/** The post's script. It loads the deck from `deck`, for the post's live
 *  figures of part `part`. And it fits the pull quotes (`fitQuotes`), when
 *  the page loads, its fonts are ready and the window changes size. Without
 *  the script, a line that does not fit wraps. */
export function postScript(deck: string, part: number): string {
  const script = `<script>
(function () {
  ${fitQuotes.toString()}
  function fitAll() {
    fitQuotes(document);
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
  if (script.includes("&"))
    throw new Error('the post\'s script has an "&": WordPress would break it');
  return htmlBlock(script);
}
