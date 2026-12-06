// The Slidev parser of a deck: the parser of the talk that holds the deck.
// The house does not depend on Slidev, and each talk has its own version, so
// a house tool that reads a deck's slides reads them as the talk's own Slidev
// does. A file outside a talk gets the root's parser, which the house tools'
// tests use (docs/talks.md, "Add a deck file").
import { createRequire } from "node:module";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

/** The part of Slidev's parser that the house tools read: its types are the
 *  talk's. */
export interface SlidevParser {
  parseSync(source: string, file: string): unknown;
}

function isParser(module: unknown): module is SlidevParser {
  return (
    typeof module === "object" &&
    module !== null &&
    "parseSync" in module &&
    typeof module.parseSync === "function"
  );
}

/** The Slidev parser that Node finds from the directory of `path`, a file in
 *  a talk: the talk's own. */
export async function slidevParserFor(path: string): Promise<SlidevParser> {
  const require = createRequire(resolve(path));
  const parser: unknown = await import(
    pathToFileURL(require.resolve("@slidev/parser/core")).href
  );
  if (!isParser(parser)) {
    throw new Error(`the @slidev/parser for ${path} has no parseSync`);
  }
  return parser;
}
