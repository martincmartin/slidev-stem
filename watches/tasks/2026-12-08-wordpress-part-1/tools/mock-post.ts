// A local mock of a WordPress post: a published post's page from the site,
// with its content replaced by a draft's (`wordpress-draft.ts --dry-run`, its JSON),
// and none of its scripts (analytics, comments). Its style sheets stay: the
// theme's, from the site.
//
//   node tasks/2026-12-08-wordpress-part-1/tools/mock-post.ts TEMPLATE CONTENT OUT [--featured URL]
//
// With --featured, the page has a featured image under its title, as the
// theme's single template writes one (3:2, cropped).
//
// TEMPLATE: the HTML of a published post (curl its URL). CONTENT: the
// draft, as `--dry-run` prints it (JSON). OUT: the mock page.
import { readFile, writeFile } from "node:fs/promises";
import { parseArgs } from "node:util";

const USAGE = "usage: node mock-post.ts TEMPLATE CONTENT OUT [--featured URL]";

/** The theme's featured image block, as it renders, with the image at `url`. */
export function featuredImage(url: string): string {
  return `<figure style="aspect-ratio:3/2;" class="wp-block-post-featured-image"><img src="${url}" alt="" style="width:100%;height:100%;object-fit:cover;"/></figure>`;
}

/** The post's content element: Twenty Twenty-Five's. */
const CONTENT_OPEN = /<div class="entry-content[^"]*wp-block-post-content[^"]*"[^>]*>/;

/** `html` with the content of its post replaced by `content`, and with no
 *  scripts but the content's. */
export function mockPost(html: string, content: string): string {
  const open = CONTENT_OPEN.exec(html);
  if (!open) throw new Error("no post content (div.entry-content) in the template");
  const start = open.index + open[0].length;
  // the content's end: its <div>s balance
  const tag = /<(\/?)div\b[^>]*>/g;
  tag.lastIndex = start;
  let depth = 1;
  let end = -1;
  for (let match = tag.exec(html); match; match = tag.exec(html)) {
    depth += match[1] === "/" ? -1 : 1;
    if (depth === 0) {
      end = match.index;
      break;
    }
  }
  if (end === -1) throw new Error("the post content's <div> does not end");
  const noScripts = (text: string): string =>
    text.replaceAll(/<script\b[\s\S]*?<\/script>/g, "");
  return `${noScripts(html.slice(0, start))}\n${content}\n${noScripts(html.slice(end))}`;
}

if (import.meta.main) {
  const { positionals, values } = parseArgs({
    allowPositionals: true,
    options: { featured: { type: "string" } },
  });
  const [template, content, out] = positionals;
  if (positionals.length !== 3 || !template || !content || !out) {
    console.error(USAGE);
    process.exitCode = 2;
  } else {
    const draft: unknown = JSON.parse(await readFile(content, "utf8"));
    if (typeof draft !== "object" || draft === null || !("content" in draft) || typeof draft.content !== "string") {
      throw new Error(`${content}: not the JSON of wordpress-draft.ts --dry-run`);
    }
    const page = mockPost(await readFile(template, "utf8"), draft.content);
    const title = /<h1 [^>]*wp-block-post-title[^>]*>[\s\S]*?<\/h1>/.exec(page);
    if (values.featured !== undefined && !title) throw new Error("no post title in the template");
    await writeFile(
      out,
      values.featured !== undefined && title
        ? page.replace(title[0], title[0] + featuredImage(values.featured))
        : page,
    );
  }
}
