// A local mock of a WordPress post: a draft (`draft.ts --dry-run`, its JSON)
// in the copy of the site's page (../addons/article/theme/), as the local
// posts are made (local-posts.ts). Served on an origin of its own, with the
// embed build on another, it loads the deck across origins, as a post does
// (../docs/article.md, "Check a post before it goes live").
//
//   node wordpress/mock-post.ts CONTENT OUT_DIR
//
// CONTENT: the draft, as `--dry-run` prints it. It writes OUT_DIR/index.html
// and OUT_DIR/theme/ (the site's styles and fonts).
import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { parseArgs } from "node:util";
import {
  POST_CATEGORY,
  postDate,
  withServerBlocks,
} from "../addons/article/post.ts";
import { postPage } from "../addons/article/theme/page.ts";
import { copyTheme } from "./local-posts.ts";

const USAGE = "usage: node wordpress/mock-post.ts CONTENT OUT_DIR";

/** The title and content of `json`, the JSON of `draft.ts --dry-run`. */
function draftOf(
  json: unknown,
  name: string,
): { title: string; content: string } {
  if (
    typeof json === "object" &&
    json !== null &&
    "title" in json &&
    typeof json.title === "string" &&
    "content" in json &&
    typeof json.content === "string"
  )
    return { title: json.title, content: json.content };
  throw new Error(`${name}: not the JSON of wordpress/draft.ts --dry-run`);
}

if (import.meta.main) {
  const { positionals } = parseArgs({ allowPositionals: true });
  const [content, out] = positionals;
  if (positionals.length !== 2 || !content || !out) {
    console.error(USAGE);
    process.exitCode = 2;
  } else {
    const draft = draftOf(
      JSON.parse(await readFile(content, "utf8")) as unknown,
      content,
    );
    const template = await copyTheme(join(out, "theme"));
    await writeFile(
      join(out, "index.html"),
      postPage(template, {
        title: draft.title,
        content: withServerBlocks(
          draft.content,
          POST_CATEGORY,
          postDate(new Date()),
        ),
        stylesheet: "theme/site.css",
      }),
    );
  }
}
