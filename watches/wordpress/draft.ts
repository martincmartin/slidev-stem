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
import type { FigureBlock, PageBlock } from "../addons/article/plan.ts";
import { postContent, postScript } from "../addons/article/post.ts";
import type { FigureHandling, Media } from "../addons/article/post.ts";
import { makeGlobe } from "../globe/model.ts";
import {
  htmlPartPage,
  partSection,
  shownSlides,
} from "../watch/article-text.ts";
import { pictureKey } from "../watch/article.ts";
import { makeArt } from "../watch/art.ts";
import { deckSlides, TALK } from "../watch/deck.ts";
import type { DeckSlide } from "../watch/deck.ts";
import { frozenDeck, SITE } from "./freeze-deck.ts";
import { pngSize, stillsDir } from "./stills.ts";
import { headmatter, paletteColours } from "./talk.ts";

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
const FROZEN_DECKS: ReadonlyMap<number, string> = new Map([
  [1, "2026-12-09-a57c191190"],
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

// ---- the blocks ------------------------------------------------------------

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

/** What a figure draws, as a deck sees it: its slide, its steps, whether it
 *  plays, its step captions and its alt text (the live figure's label), and
 *  its slide's frontmatter but the article's keys (which change the text,
 *  not the figure). */
function drawing(figure: FigureBlock, slides: readonly DeckSlide[]): string {
  const frontmatter = Object.entries(
    slideOf(figure, slides)?.frontmatter ?? {},
  ).filter(([key]) => !key.startsWith("article"));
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
function figureDrift(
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
    "id" in value &&
    typeof value.id === "number" &&
    "source_url" in value &&
    typeof value.source_url === "string"
  ) {
    return { id: value.id, url: value.source_url };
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

function statusOf(value: unknown): string {
  if (typeof value === "object" && value !== null && "status" in value) {
    return String(value.status);
  }
  throw new Error("the post has no status");
}

/** The address of each other part's post that is published. */
async function publishedParts(
  site: Site,
  part: number,
): Promise<Map<number, string>> {
  const found = new Map<number, string>();
  for (const [other, id] of PART_POSTS) {
    if (other === part) continue;
    const post: unknown = await site.request(
      `/wp/v2/posts/${String(id)}?context=edit&_fields=status,link`,
    );
    if (statusOf(post) !== "publish") continue;
    if (
      typeof post === "object" &&
      post !== null &&
      "link" in post &&
      typeof post.link === "string"
    ) {
      found.set(other, post.link);
    } else {
      throw new Error(`post ${String(id)} has no link`);
    }
  }
  return found;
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
    throw new Error("set WP_USER and WP_APP_PASSWORD (the header says how)");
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
  const pageOf = (deck: readonly DeckSlide[]): PageBlock[] =>
    htmlPartPage(deck, watch, part);
  const figuresOf = (blocks: readonly PageBlock[]): FigureBlock[] =>
    blocks.filter((block): block is FigureBlock => block.kind === "figure");
  const page = pageOf(slides);
  const figures = figuresOf(page);
  // the excerpt and Jetpack's SEO fields, from the part's section slide
  const section = partSection(slides, watch, part);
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
    const then = figuresOf(pageOf(thenSlides));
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
      const path = join(stillsDir(values.dist, part), `${figure.id}.png`);
      const bytes = new Uint8Array(await readFile(path));
      const hash = createHash("sha256")
        .update(bytes)
        .digest("hex")
        .slice(0, 10);
      return { figure, path, bytes, name: `watches-${figure.id}-${hash}` };
    }),
  );
  // the stills already in the media library, in one request
  const inLibrary = site
    ? await mediaBySlug(
        site,
        stills.map((still) => still.name),
      )
    : new Map<string, Media>();
  const handling = new Map<FigureBlock, FigureHandling>();
  for (const { figure, path, bytes, name } of stills) {
    const stillUrl =
      values.stills === undefined
        ? `(upload ${path})`
        : new URL(
            `post/${String(part)}/figures/${figure.id}.png`,
            values.stills,
          ).href;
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
  const featured = figures[0] ?? null;
  const published = site
    ? await publishedParts(site, part)
    : new Map<number, string>();
  const head = await headmatter();
  const colours = await paletteColours(head);
  const source = head["articleSource"];
  const post = postContent(page, {
    pageUrl: new URL(`article/${String(part)}/`, PUBLISHED_DECK),
    colours,
    handlingOf,
    source: typeof source === "string" ? source : null,
    postOf: (other) => published.get(other) ?? null,
    licenses: new URL("licenses.txt", deck).href,
  });
  const title = post.title;
  const content = `${post.content}\n\n${postScript(deck, part)}`;
  const featuredMedia = featured ? handlingOf(featured).media.id : 0;

  const live = [...handling.values()].filter(
    (each) => each.kind === "live",
  ).length;
  console.error(
    `${String(figures.length)} figures: ${String(live)} live, ${String(figures.length - live)} images; featured: ${featured?.id ?? "none"}`,
  );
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
    console.log(
      `created draft ${String(id)}: ${SITE}/?p=${String(id)}&preview=true`,
    );
    return;
  }
  const id = Number(values.post);
  const status = statusOf(
    await site.request(`/wp/v2/posts/${String(id)}?context=edit`),
  );
  const allowed = values.published ? ["draft", "publish"] : ["draft"];
  if (!allowed.includes(status)) {
    throw new Error(
      `post ${String(id)} is "${status}", not ${allowed.join(" or ")}: not changed${values.published ? "" : " (--published: a published post too)"}`,
    );
  }
  await site.json(`/wp/v2/posts/${String(id)}`, "POST", {
    content,
    excerpt,
    meta,
    featured_media: featuredMedia,
  });
  console.log(
    `updated ${status === "draft" ? "draft" : "published post"} ${String(id)}: ${SITE}/?p=${String(id)}${status === "draft" ? "&preview=true" : ""}`,
  );
}

if (import.meta.main) {
  await main();
}
