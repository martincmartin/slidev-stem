// The embed build: the deck that a page other than its own loads, to draw a
// part's figures in their boxes (../../docs/article.md, "The figures in
// another page"). Node only.
import { execFileSync } from "node:child_process";
import { readFile } from "node:fs/promises";
import { join, resolve } from "node:path";

/** `value` as an origin, such as `https://example.org`: without the "/"
 *  at its end, if it has one. `null` if it is not an origin: it has a path. */
export function parseOrigin(value: string): string | null {
  const origin = value.replace(/\/+$/, "");
  return /^https?:\/\/[^/]+$/.test(origin) ? origin : null;
}

/** Build the embed build of the talk in `talk` (a directory: Slidev builds
 *  its slides.md) into `out` (from the current directory, not `talk`), with
 *  its base at `base`, an absolute URL: its code runs in another page. The
 *  build's output goes to stderr. */
export function buildEmbed(talk: string, base: string, out: string): void {
  if (!/^https?:\/\/[^/]+\/(.*\/)?$/.test(base)) {
    throw new Error(`${base}: not an absolute URL that ends in "/"`);
  }
  execFileSync(
    "pnpm",
    ["exec", "slidev", "build", "--base", base, "--out", resolve(out)],
    {
      cwd: talk,
      env: { ...process.env, ARTICLE_EMBED: "1" },
      stdio: ["ignore", 2, 2],
    },
  );
}

/** A built deck's base (Slidev's --base), from its index.html: where its
 *  entry script is. */
function builtBase(index: string): string {
  const base = /src="([^"]*)assets\/index-[^"]*\.js"/.exec(index)?.[1];
  if (base === undefined) throw new Error("no entry script in index.html");
  return base;
}

/** The addresses of a built deck that `origin` serves, and of the embed
 *  build beside it. */
export interface DeckSite {
  /** The deck's: its origin and base, ending in "/". */
  readonly deck: string;
  /** The embed build's: `<deck>embed/`. */
  readonly embed: string;
}

/** Build the embed build of the talk in `talk` beside the built deck `deck`
 *  (a directory), at DECK/embed/, for `origin` (`parseOrigin`) to serve
 *  with the deck. */
export async function embedBeside(
  talk: string,
  deck: string,
  origin: string,
): Promise<DeckSite> {
  const site = `${origin}${builtBase(await readFile(join(deck, "index.html"), "utf8"))}`;
  const embed = `${site}embed/`;
  buildEmbed(talk, embed, join(deck, "embed"));
  return { deck: site, embed };
}
