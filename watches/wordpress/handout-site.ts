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
// Each page tells search engines not to list it.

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
      await writeFile(path, unlisted(await readFile(path, "utf8")));
    }),
  );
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
  // The new copy takes the address, with the assets/ of the copies before it
  // too: the site's cache, or a reader's browser, can still have an earlier
  // index.html, which loads them. A name there has its content's hash, so the
  // same name is the same file.
  remote(
    `rm -rf '${serverDir}.old' && if test -e '${serverDir}'; then cp -R '${serverDir}/assets/.' '${part}/assets/' && mv '${serverDir}' '${serverDir}.old'; fi && mv '${part}' '${serverDir}' && rm -rf '${serverDir}.old'`,
  );
  await checkServed(`${SITE}${path}`, out.path);
  console.error(`${String(files)} files, each the build's (SHA-256)`);
  console.log(`${SITE}${path}`);
}

if (import.meta.main) {
  await main();
}
