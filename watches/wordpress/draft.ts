// A part of the article as a WordPress post, through the site's REST API,
// with one copy of the deck drawing all its live figures (the embed build).
// What the post holds, and how to run this: docs/article.md, "A part as a
// blog post".
//
//   node wordpress/draft.ts --dry-run [--stills URL]
//   node wordpress/draft.ts --create
//   node wordpress/draft.ts --post ID [--published]
//
// Options: --part N (default 1), --deck URL (the embed build: default the
// part's frozen copy, else GitHub Pages'), --dist DIR (default dist).

import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdtempDisposable, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { parseArgs } from "node:util";
import type { FigureBlock } from "../addons/article/plan.ts";
import {
  postContent,
  postScript,
  PUBLISHED_DECK,
  PUBLISHED_EMBED,
} from "../addons/article/post.ts";
import type { FigureHandling, Media } from "../addons/article/post.ts";
import { makeGlobe } from "../globe/model.ts";
import { htmlParts } from "../watch/article-text.ts";
import type { HtmlPart } from "../watch/article-text.ts";
import { pictureKey } from "../watch/article.ts";
import { makeArt } from "../watch/art.ts";
import { deckSlides, shownSlides, TALK } from "../watch/deck.ts";
import type { DeckSlide } from "../watch/deck.ts";
import { isRecord } from "../webgl/checked.ts";
import { figureSvg, talkPalette } from "./featured.ts";
import { frozenDeck } from "./freeze-deck.ts";
import { copyToServer, remote, SERVER_ROOT, SITE } from "./server.ts";
import { pngSize, stillsPath } from "./stills.ts";
import { postSettings } from "../addons/article/talk.ts";

/** Each part's frozen copy of the embed build, on the site (freeze-deck.ts),
 *  by its name: its commit's date and hash. A published post's figures depend
 *  on neither GitHub nor later changes. */
const FROZEN_DECKS: ReadonlyMap<number, string> = new Map([
  [1, "2026-12-29-5a6d604bcb"],
  [2, "2026-12-29-5a6d604bcb"],
]);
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

const USAGE = `usage: node wordpress/draft.ts (--dry-run [--stills URL] | --create | --post ID [--published])
       [--part N] [--deck URL] [--dist DIR]`;

// ---- the page --------------------------------------------------------------

/** Whether a figure is live: it plays, has steps, or shows the watch. A
 *  story map (art of the globe alone, at one step) is a still: it does not
 *  move. */
function isLive(figure: FigureBlock, slides: readonly DeckSlide[]): boolean {
  if (figure.play || figure.steps.length > 1) return true;
  const frontmatter = slideOf(figure, slides)?.frontmatter ?? {};
  const art = frontmatter["art"];
  if (Array.isArray(art) && art.every((piece) => piece === "globe"))
    return false;
  return figure.steps.some(
    (clicks) => pictureKey(frontmatter, clicks) !== null,
  );
}

/** A figure's slide: its number counts the shown slides only. */
function slideOf(
  figure: FigureBlock,
  slides: readonly DeckSlide[],
): DeckSlide | undefined {
  return shownSlides(slides)[figure.slide - 1];
}

/** A slide's settings that change the article's text or the handout, not a
 *  figure, such as `articleTitle` and `handoutPages`. `article` is not one of
 *  them: it sets a figure's view, controls and speed. */
const NOT_DRAWN = /^(?:article|handout)[A-Z]/;

/** What a figure draws, as a deck sees it: its slide, its steps, whether it
 *  plays, its step captions and its alt text (the live figure's label), and
 *  its slide's frontmatter but the settings that no figure draws. */
function drawing(figure: FigureBlock, slides: readonly DeckSlide[]): string {
  const frontmatter = Object.entries(
    slideOf(figure, slides)?.frontmatter ?? {},
  ).filter(([key]) => !NOT_DRAWN.test(key));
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
export function figureDrift(
  now: readonly FigureBlock[],
  nowSlides: readonly DeckSlide[],
  then: readonly FigureBlock[],
  thenSlides: readonly DeckSlide[],
): string[] {
  const thenById = new Map(then.map((figure) => [figure.id, figure]));
  return now.flatMap((figure) => {
    const old = thenById.get(figure.id);
    return old && drawing(old, thenSlides) === drawing(figure, nowSlides)
      ? []
      : [figure.id];
  });
}

/** The slides of slides.md at `commit`. */
async function slidesAt(commit: string): Promise<DeckSlide[]> {
  await using dir = await mkdtempDisposable(
    join(tmpdir(), "wordpress-slides-"),
  );
  const markdown = execFileSync("git", ["show", `${commit}:./slides.md`], {
    cwd: TALK,
  });
  await writeFile(join(dir.path, "slides.md"), markdown);
  return await deckSlides(dir.path);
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
    const response = await fetch(`${SITE}/wp-json${path}`, {
      ...init,
      headers,
    });
    const text = await response.text();
    if (!response.ok) {
      throw new Error(
        `${init.method ?? "GET"} ${path}: HTTP ${String(response.status)}: ${text.slice(0, 500)}`,
      );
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
    "source_url" in value &&
    typeof value.source_url === "string"
  ) {
    return { id: idOf(value), url: value.source_url };
  }
  throw new Error(`not a media item: ${JSON.stringify(value).slice(0, 200)}`);
}

/** The most items that WordPress gives in one answer. */
const MEDIA_PAGE = 100;

/** The media items whose slugs are `names`, by slug: one request for each
 *  `MEDIA_PAGE` names. A still's name has a hash of its bytes, so an item
 *  with its name is the same still. */
async function mediaBySlug(
  site: Site,
  names: readonly string[],
): Promise<Map<string, Media>> {
  const found = new Map<string, Media>();
  for (let start = 0; start < names.length; start += MEDIA_PAGE) {
    const batch = names.slice(start, start + MEDIA_PAGE);
    const items = await site.request(
      `/wp/v2/media?per_page=${String(MEDIA_PAGE)}&slug=${batch.map(encodeURIComponent).join(",")}`,
    );
    if (!Array.isArray(items))
      throw new Error("the media library's answer is not a list");
    for (const item of items as unknown[]) {
      if (
        typeof item === "object" &&
        item !== null &&
        "slug" in item &&
        typeof item.slug === "string"
      )
        found.set(item.slug, mediaOf(item));
    }
  }
  return found;
}

/** Uploads a still to the media library as `name`, with its alt text. */
async function uploadStill(
  site: Site,
  name: string,
  bytes: Uint8Array,
  alt: string,
): Promise<Media> {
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
  await site.json(`/wp/v2/media/${String(media.id)}`, "POST", {
    alt_text: alt,
  });
  return media;
}

/** The PHP that makes an SVG's attachment in the media library (`main`
 *  first looks for one by its name, through REST, which lists SVG
 *  attachments): WordPress refuses SVG uploads, but shows an attachment of
 *  type image/svg+xml as an image. Its data comes as base64 JSON, so that no
 *  shell quotes it. The attachment has no size in its metadata, so Jetpack
 *  does not take it for a link preview (docs/article.md, "The featured
 *  image"). */
function attachmentScript(data: {
  file: string;
  name: string;
  alt: string;
}): string {
  const encoded = Buffer.from(JSON.stringify(data)).toString("base64");
  return `<?php
$data = json_decode(base64_decode('${encoded}'), true);
$id = wp_insert_attachment(['post_mime_type' => 'image/svg+xml', 'post_title' => $data['name'], 'post_name' => $data['name'], 'post_status' => 'inherit'], $data['file'], 0, true);
if (is_wp_error($id)) { fwrite(STDERR, $id->get_error_message()); exit(1); }
update_post_meta($id, '_wp_attachment_image_alt', $data['alt']);
echo wp_json_encode(['id' => $id, 'source_url' => wp_get_attachment_url($id)]);
`;
}

/** Copies an SVG to the media library's folder over SSH, as `name`.svg,
 *  and makes its attachment: the web and the REST API refuse SVG uploads.
 *  A file of that name must have the same bytes (its name has their
 *  hash). */
async function uploadSvg(
  name: string,
  svg: string,
  alt: string,
): Promise<Media> {
  if (!/^[a-z0-9-]+$/.test(name)) throw new Error(`a bad file name: ${name}`);
  const hash = createHash("sha256").update(svg).digest("hex");
  const folder = remote("wp eval 'echo wp_upload_dir()[\"path\"];'").trim();
  if (
    !folder.startsWith(`${SERVER_ROOT}/wp-content/uploads/`) ||
    !/^[\w/.-]+$/.test(folder)
  ) {
    throw new Error(`an unexpected uploads folder: ${folder}`);
  }
  const target = `${folder}/${name}.svg`;
  const sumOf = (): string =>
    remote(`sha256sum '${target}' 2>/dev/null || true`).split(" ")[0] ?? "";
  const there = sumOf();
  if (there === "") {
    await using dir = await mkdtempDisposable(join(tmpdir(), "wordpress-svg-"));
    const local = join(dir.path, `${name}.svg`);
    await writeFile(local, svg);
    copyToServer(local, target);
    if (sumOf() !== hash) throw new Error(`${target}: the copy differs`);
  } else if (there !== hash) {
    throw new Error(`${target} is on the server with other bytes`);
  }
  return mediaOf(
    JSON.parse(
      remote("wp eval-file -", attachmentScript({ file: target, name, alt })),
    ),
  );
}

/** The Jetpack Social options of `post` (as the REST API gives it, with
 *  `context=edit`), with `media` (the featured figure's PNG still) as its
 *  image for link previews, or none if `null`: its attached media, which
 *  Jetpack's Open Graph and Twitter tags take before the featured image.
 *  Set at each write, so that no earlier still stays; the other options are
 *  kept. */
function previewOptions(
  post: unknown,
  media: Media | null,
): Record<string, unknown> {
  const meta = isRecord(post) && isRecord(post["meta"]) ? post["meta"] : {};
  const options = meta["jetpack_social_options"];
  return {
    ...(isRecord(options) ? options : {}),
    attached_media: media
      ? [{ id: media.id, url: media.url, type: "image/png" }]
      : [],
  };
}

/** A short name for `bytes`: the start of their SHA-256, in hex. */
function shortHash(bytes: string | Uint8Array): string {
  return createHash("sha256").update(bytes).digest("hex").slice(0, 10);
}

function statusOf(value: unknown): string {
  if (typeof value === "object" && value !== null && "status" in value) {
    return String(value.status);
  }
  throw new Error("the post has no status");
}

function idOf(value: unknown): number {
  if (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    typeof value.id === "number"
  ) {
    return value.id;
  }
  throw new Error("the answer has no id");
}

// ---- the command -----------------------------------------------------------

/** The login: `WP_USER` and `WP_APP_PASSWORD`. */
function siteLogin(): Login {
  const user = process.env["WP_USER"];
  const password = process.env["WP_APP_PASSWORD"];
  if (!user || !password)
    throw new Error(
      'set WP_USER and WP_APP_PASSWORD (docs/article.md, "A part as a blog post", says how)',
    );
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
  const modes = [
    values["dry-run"],
    values.create,
    values.post !== undefined,
  ].filter(Boolean);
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
  const parts = htmlParts(slides, watch);
  const partIn = (all: readonly HtmlPart[]): HtmlPart => {
    const each = all[part - 1];
    if (!each) throw new Error(`the article has no part ${String(part)}`);
    return each;
  };
  const figuresOf = ({ page }: HtmlPart): FigureBlock[] =>
    page.filter((block): block is FigureBlock => block.kind === "figure");
  const current = partIn(parts);
  const { page, section } = current;
  const figures = figuresOf(current);
  // the excerpt and Jetpack's SEO fields, from the part's section slide
  const excerpt = section?.description ?? null;
  if (excerpt === null)
    throw new Error(
      `part ${String(part)} has no articleDescription: the post's excerpt`,
    );
  const meta: SeoMeta = {
    jetpack_seo_html_title: section?.documentTitle ?? "",
    advanced_seo_description: excerpt,
  };

  const frozenName =
    values.deck === undefined ? FROZEN_DECKS.get(part) : undefined;
  const frozen = frozenName === undefined ? null : frozenDeck(frozenName);
  const chosen = values.deck ?? frozen?.url ?? PUBLISHED_EMBED;
  const deck = chosen.endsWith("/") ? chosen : `${chosen}/`;
  if (frozen) {
    const thenSlides = await slidesAt(frozen.commit);
    const then = figuresOf(partIn(htmlParts(thenSlides, watch)));
    const drift = figureDrift(figures, slides, then, thenSlides);
    if (drift.length > 0) {
      throw new Error(
        `the frozen deck (${frozen.commit}) draws these figures otherwise, or not at all: ${drift.join(", ")}. Freeze a new copy (freeze-deck.ts), and name it in FROZEN_DECKS.`,
      );
    }
  }

  const site = values["dry-run"] ? null : new Site(siteLogin());

  const stills = await Promise.all(
    figures.map(async (figure) => {
      const path = join(values.dist, stillsPath(part), `${figure.id}.png`);
      const bytes = new Uint8Array(await readFile(path));
      const name = `watches-${figure.id}-${shortHash(bytes)}`;
      return { figure, path, bytes, name };
    }),
  );
  // the featured image: the first figure, as an animated SVG if it can be
  // one, and its PNG still for link previews; else the PNG
  const featured = figures[0] ?? null;
  const featuredSlide = featured ? slideOf(featured, slides) : undefined;
  const animated =
    featured && featuredSlide
      ? figureSvg(
          watch,
          featuredSlide.frontmatter,
          featured.steps[0] ?? 0,
          await talkPalette(),
        )
      : { reason: "the figure has no slide" };
  const svg =
    typeof animated === "string"
      ? // by its bytes alone: parts that start with the same picture share it
        { text: animated, name: `watches-animated-${shortHash(animated)}` }
      : animated;
  // the stills and the SVG already in the media library, in one request
  const inLibrary = site
    ? await mediaBySlug(site, [
        ...stills.map((still) => still.name),
        ...("reason" in svg ? [] : [svg.name]),
      ])
    : new Map<string, Media>();
  const handling = new Map<FigureBlock, FigureHandling>();
  for (const { figure, path, bytes, name } of stills) {
    const stillUrl =
      values.stills === undefined
        ? `(upload ${path})`
        : new URL(`${stillsPath(part)}${figure.id}.png`, values.stills).href;
    handling.set(figure, {
      kind: isLive(figure, slides) ? "live" : "image",
      size: pngSize(bytes, path),
      media: site
        ? (inLibrary.get(name) ??
          (await uploadStill(site, name, bytes, figure.alt ?? "")))
        : { id: 0, url: stillUrl },
    });
  }

  const handlingOf = (figure: FigureBlock): FigureHandling => {
    const each = handling.get(figure);
    if (!each) throw new Error(`no handling for figure ${figure.id}`);
    return each;
  };
  // a link to another part goes to its post (its section's articlePost),
  // and is left out, its text kept, until it has one: the posts link to
  // WordPress.com, not to the deck's site (the user's decision)
  const { colours, source } = await postSettings(TALK);
  const post = postContent(page, {
    part,
    deck: PUBLISHED_DECK,
    colours,
    handlingOf,
    source,
    postOf: (other) => parts[other - 1]?.section?.post ?? null,
    embed: deck,
  });
  const title = post.title;
  const content = `${post.content}\n\n${postScript(deck, part)}`;
  const still = featured ? handlingOf(featured).media : null;
  const svgMedia =
    site && !("reason" in svg)
      ? (inLibrary.get(svg.name) ??
        (await uploadSvg(svg.name, svg.text, featured?.alt ?? "")))
      : null;
  const featuredMedia = svgMedia?.id ?? still?.id ?? 0;

  const live = [...handling.values()].filter(
    (each) => each.kind === "live",
  ).length;
  console.error(
    `${String(figures.length)} figures: ${String(live)} live, ${String(figures.length - live)} images; featured: ${featured?.id ?? "none"}`,
  );
  if (featured) {
    console.error(
      "reason" in svg
        ? `featured image: its PNG still (no SVG: ${svg.reason})`
        : `featured image: ${svg.name}.svg (${String(Buffer.byteLength(svg.text))} bytes); link previews: its PNG still`,
    );
  }
  if (!site) {
    console.log(JSON.stringify({ title, excerpt, meta, content }));
    return;
  }
  if (values.create) {
    const found = await site.request(`/wp/v2/categories?slug=${CATEGORY_SLUG}`);
    const category =
      Array.isArray(found) && found.length > 0 ? idOf(found[0]) : null;
    if (category === null)
      throw new Error(`no category "${CATEGORY_SLUG}" on the site`);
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
    // a new post's options are Jetpack's defaults: read them to keep them
    const made = await site.request(`/wp/v2/posts/${String(id)}?context=edit`);
    await site.json(`/wp/v2/posts/${String(id)}`, "POST", {
      meta: { jetpack_social_options: previewOptions(made, still) },
    });
    console.log(
      `created draft ${String(id)}: ${SITE}/?p=${String(id)}&preview=true`,
    );
    return;
  }
  const id = Number(values.post);
  const before = await site.request(`/wp/v2/posts/${String(id)}?context=edit`);
  const status = statusOf(before);
  const allowed = values.published ? ["draft", "publish"] : ["draft"];
  if (!allowed.includes(status)) {
    throw new Error(
      `post ${String(id)} is "${status}", not ${allowed.join(" or ")}: not changed${values.published ? "" : " (--published: a published post too)"}`,
    );
  }
  await site.json(`/wp/v2/posts/${String(id)}`, "POST", {
    content,
    excerpt,
    meta: {
      ...meta,
      jetpack_social_options: previewOptions(before, still),
    },
    featured_media: featuredMedia,
  });
  console.log(
    `updated ${status === "draft" ? "draft" : "published post"} ${String(id)}: ${SITE}/?p=${String(id)}${status === "draft" ? "&preview=true" : ""}`,
  );
}

if (import.meta.main) {
  await main();
}
