// The embed build: the deck that a page other than its own loads, to draw a
// part's figures in their boxes (../../docs/article.md, "The figures in
// another page"). Node only.
import { execFileSync } from "node:child_process";

/** Build the embed build of the talk in `talk` (a directory: Slidev builds
 *  its slides.md) into `out`, with its base at `base`, an absolute URL: its
 *  code runs in another page. The build's output goes to stderr. */
export function buildEmbed(talk: string, base: string, out: string): void {
  if (!/^https?:\/\/[^/]+\/(.*\/)?$/.test(base)) {
    throw new Error(`${base}: not an absolute URL that ends in "/"`);
  }
  execFileSync(
    "pnpm",
    ["exec", "slidev", "build", "--base", base, "--out", out],
    {
      cwd: talk,
      env: { ...process.env, ARTICLE_EMBED: "1" },
      stdio: ["ignore", 2, 2],
    },
  );
}

/** A built deck's base (Slidev's --base), from its index.html: where its
 *  entry script is. */
export function builtBase(index: string): string {
  const base = /src="([^"]*)assets\/index-[^"]*\.js"/.exec(index)?.[1];
  if (base === undefined) throw new Error("no entry script in index.html");
  return base;
}
