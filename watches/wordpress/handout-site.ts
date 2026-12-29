// The live handout on the web, for the few people who have its address: the
// whole talk with its private photos, clips and song lines, each slide above
// its handout text (docs/handout.md, "The handout on the web").
//
//   node wordpress/handout-site.ts          # also `pnpm handout:publish`
//   node wordpress/handout-site.ts --out DIR   # only build it, into DIR
//
// It builds the working tree's deck, copies it to the blog's server, and puts
// it in the place of the copy that is there. The address is a secret, because
// this repo is public: it is in stem-private, never here (`ADDRESS_FILE`).
// Each page tells search engines not to list it, and tells the site's log which
// slides its reader stops at.

import {
  mkdtempDisposable,
  readdir,
  readFile,
  writeFile,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { createJiti } from "jiti";
import type * as HandoutBuild from "slidev-addon-handout/src/build.ts";
import { TALK } from "../watch/deck.ts";
import {
  checkServed,
  remote,
  SERVER_ROOT,
  SITE,
  uploadPart,
} from "./server.ts";

const PRIVATE = join(TALK, "..", "..", "stem-private", "watches");
/** The handout's path on the site, such as `/decks/a-name-nobody-guesses/`. */
const ADDRESS_FILE = join(PRIVATE, "handout-address.txt");
const USAGE = "usage: node wordpress/handout-site.ts [--out DIR]";

/** The path on the site that `text`, the address file's, gives. The end of
 *  its name must be hard to guess, and the path must be safe to quote in a
 *  command on the server. */
export function parseAddress(text: string): string {
  const path = text.trim();
  if (!/^\/decks\/[a-z0-9-]*[a-z0-9]{12}\/$/.test(path)) {
    throw new Error(
      `${ADDRESS_FILE}: not /decks/NAME/, with 12 random letters and digits at the end of NAME`,
    );
  }
  return path;
}

/** `html` with the tags that keep it out of search engines, and its address
 *  out of what a browser tells the sites that it links to. */
export function unlisted(html: string): string {
  const tags =
    '<meta name="robots" content="noindex, nofollow, noarchive, noimageindex"><meta name="referrer" content="no-referrer">';
  const marked = html.replace(/<head>/i, (head) => `${head}${tags}`);
  if (marked === html) throw new Error("a page with no <head>");
  return marked;
}

/** An empty file of the site, which `reportSlides` asks for. */
const REPORT_FILE = "slide.txt";

/** Runs in the reader's browser, from its source in the page, so it can use
 *  only what is in it. It asks for `file` at each slide that the reader stops
 *  at, so that the site's log has the slide, with the name in the reader's
 *  address (`?for=alice`), and what can tell one reader's device from
 *  another's (docs/handout.md, "Who opened it"). */
function reportSlides(file: string): void {
  let reported: string | undefined;
  setInterval(() => {
    const slide = /^#\/handout\/(\d+)/.exec(location.hash)?.[1];
    if (slide === undefined || slide === reported) return;
    reported = slide;
    const query = new URLSearchParams({
      slide,
      for: new URLSearchParams(location.search).get("for") ?? "",
      screen: `${String(screen.width)}x${String(screen.height)}`,
      zone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      language: navigator.language,
      // a new address each time, so that no cache answers
      time: String(Date.now()),
    });
    // offline, the handout still works
    fetch(`${file}?${query.toString()}`).catch(() => undefined);
  }, 1000);
}

/** `html` with `reportSlides`. It is at the end of the head: a browser looks for
 *  the page's `<meta charset>` only in its first 1024 bytes. */
export function reporting(html: string): string {
  const script = `<script>(${reportSlides.toString()})("${REPORT_FILE}");</script>`;
  const marked = html.replace(/<\/head>/i, (end) => `${script}${end}`);
  if (marked === html) throw new Error("a page with no </head>");
  return marked;
}

/** A file in the `assets/` of the copy on the server. */
interface Asset {
  /** Its path from `assets/`. */
  readonly path: string;
  /** Its date there: when the last copy that had it was made, in seconds since
   *  1970. All files of a copy have the same one. */
  readonly copiedAt: number;
}

const DAY = 24 * 60 * 60;

/** The `assets` that a page can still load at `now`: those of each copy that
 *  the address had in the last day. The site's cache, or a reader's browser,
 *  can have an earlier index.html, which loads them. */
export function stillNeeded(assets: readonly Asset[], now: number): Asset[] {
  // The copy that the address had a day ago is the newest one that is so old
  const oldest = Math.max(
    ...assets
      .map(({ copiedAt }) => copiedAt)
      .filter((copiedAt) => copiedAt <= now - DAY),
  );
  return assets.filter(({ copiedAt }) => copiedAt >= oldest);
}

/** The files in the `assets/` of the copy at `serverDir`, if there is one. */
function assetsAt(serverDir: string): Asset[] {
  return remote(
    `if test -e '${serverDir}'; then cd '${serverDir}/assets' && find . -type f -printf '%T@ %p\\n'; fi`,
  )
    .split("\n")
    .filter((line) => line !== "")
    .map((line) => {
      const [date = "", path = ""] = line.split(/ (.*)/, 2);
      return { path, copiedAt: Number(date) };
    });
}

/** Puts the copy `part` at `serverDir`, in the place of the one that is there,
 *  with the files of earlier copies that a page can still load. */
function replaceCopy(part: string, serverDir: string): void {
  const now = Math.floor(Date.now() / 1000);
  const kept = stillNeeded(assetsAt(serverDir), now);
  // `cp`: -p keeps a file's date, and -u the new copy's own file. A name in
  // assets/ has its content's hash, so the same name is the same file.
  remote(
    [
      `rm -rf '${serverDir}.old'`,
      `find '${part}/assets' -type f -exec touch -d '@${String(now)}' {} +`,
      `if test -e '${serverDir}'; then (cd '${serverDir}/assets' && xargs -r -d '\\n' cp -pu --parents -t '${part}/assets') && mv '${serverDir}' '${serverDir}.old'; fi`,
      `mv '${part}' '${serverDir}'`,
      `rm -rf '${serverDir}.old'`,
    ].join(" && "),
    kept.map(({ path }) => path).join("\n"),
  );
}

/** Builds the site of the handout, at `base`, into `out`. */
async function build(out: string, base: string): Promise<void> {
  // Node does not run TypeScript that is in node_modules: jiti does
  const { buildWeb } = await createJiti(import.meta.url).import<
    typeof HandoutBuild
  >("slidev-addon-handout/src/build.ts");
  buildWeb(TALK, out, base);

  const pages = (await readdir(out)).filter((file) => file.endsWith(".html"));
  await Promise.all(
    pages.map(async (file) => {
      const path = join(out, file);
      await writeFile(path, reporting(unlisted(await readFile(path, "utf8"))));
    }),
  );
  await writeFile(join(out, REPORT_FILE), "");
}

async function main(): Promise<void> {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: { out: { type: "string" } },
  });
  if (positionals.length > 0) {
    console.error(USAGE);
    process.exitCode = 2;
    return;
  }
  const path = parseAddress(await readFile(ADDRESS_FILE, "utf8"));
  if (values.out !== undefined) {
    await build(resolve(values.out), path);
    return;
  }
  // removed at the end, also after an error
  await using out = await mkdtempDisposable(join(tmpdir(), "handout-site-"));
  await build(out.path, path);
  const serverDir = `${SERVER_ROOT}${path.slice(0, -1)}`;
  const { part, files } = await uploadPart(out.path, serverDir);
  replaceCopy(part, serverDir);
  await checkServed(`${SITE}${path}`, out.path);
  console.error(`${String(files)} files, each the build's (SHA-256)`);
  console.log(`${SITE}${path}`);
}

if (import.meta.main) {
  await main();
}
