// The site's page of a post, copied for the dev server's post page
// (../dev-post.ts): its markup (post.html), its styles in one sheet
// (site.css), and the files that the styles load (assets/). The copy makes
// no request to the site or to anyone else: it has no scripts, frames or
// images, and its forms send nothing.
//
//   node addons/article/theme/fetch.ts URL
//
// URL: the page of a published post, for example Part 1's (its
// `articlePost`). Run it again when the site's theme, plugins or fonts
// change, and check the licences in README.md.
import { mkdir, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import {
  defaultTreeAdapter as tree,
  html,
  parse,
  serializeOuter,
} from "parse5";
import type { DefaultTreeAdapterMap } from "parse5";

type ParentNode = DefaultTreeAdapterMap["parentNode"];
type Element = DefaultTreeAdapterMap["element"];

const USAGE = "usage: node addons/article/theme/fetch.ts URL";

/** The elements that load something, or run: none is in the copy. */
const LOADERS = new Set([
  "audio",
  "embed",
  "iframe",
  "img",
  "link",
  "noscript",
  "object",
  "picture",
  "script",
  "source",
  "style",
  "video",
]);

/** The attributes that load something: the copy has none left. */
const LOADING_ATTRIBUTES = new Set(["src", "srcset", "poster", "data"]);

/** A style sheet of the page, in its order there. */
export type Sheet = { readonly media: string } & (
  | { readonly kind: "link"; readonly href: URL }
  | { readonly kind: "inline"; readonly css: string; readonly label: string }
);

/** The page's markup, ready for the copy, and its style sheets. */
export interface PageParts {
  readonly markup: string;
  readonly sheets: readonly Sheet[];
}

function attribute(element: Element, name: string): string | undefined {
  return element.attrs.find((each) => each.name === name)?.value;
}

function hasClass(element: Element, name: string): boolean {
  return (attribute(element, "class") ?? "").split(/\s+/).includes(name);
}

/** The elements under `parent`, in document order. */
function elementsUnder(parent: ParentNode): Element[] {
  return parent.childNodes.flatMap((child) =>
    tree.isElementNode(child) ? [child, ...elementsUnder(child)] : [],
  );
}

function textOf(element: Element): string {
  return element.childNodes
    .map((child) => (tree.isTextNode(child) ? child.value : ""))
    .join("");
}

/** The page `source` (at `pageUrl`): its site blocks (`.wp-site-blocks`)
 *  with nothing that loads or sends, and the post's content emptied; and
 *  its style sheets, in order, but the post's own (in its content). */
export function pageParts(source: string, pageUrl: URL): PageParts {
  const document = parse(source);
  const all = elementsUnder(document);
  const content = all.find((element) =>
    hasClass(element, "wp-block-post-content"),
  );
  const body = all.find((element) => element.tagName === "body");
  const blocks = all.find((element) => hasClass(element, "wp-site-blocks"));
  if (!body || !blocks || !content) {
    throw new Error("the page has no .wp-site-blocks or post content");
  }
  const inContent = new Set(elementsUnder(content));
  const sheets: Sheet[] = [];
  for (const element of all.filter((each) => !inContent.has(each))) {
    const media = attribute(element, "media") ?? "all";
    if (
      element.tagName === "link" &&
      (attribute(element, "rel") ?? "").split(/\s+/).includes("stylesheet")
    ) {
      const href = attribute(element, "href");
      if (!href) throw new Error("a style sheet's <link> has no href");
      sheets.push({ kind: "link", href: new URL(href, pageUrl), media });
    } else if (element.tagName === "style") {
      const id = attribute(element, "id");
      sheets.push({
        kind: "inline",
        css: textOf(element),
        label: id ? `<style id="${id}">` : "<style>",
        media,
      });
    }
  }
  for (const child of [...content.childNodes]) tree.detachNode(child);
  for (const element of elementsUnder(blocks)) {
    if (
      LOADERS.has(element.tagName) ||
      (element.tagName === "input" && attribute(element, "type") === "hidden")
    ) {
      tree.detachNode(element);
    } else if (element.tagName === "form") {
      element.attrs = element.attrs.filter((each) => each.name !== "action");
    }
  }
  for (const element of elementsUnder(blocks)) {
    for (const each of element.attrs) {
      const external =
        LOADING_ATTRIBUTES.has(each.name) ||
        (each.name === "style" && each.value.includes("url(")) ||
        (element.namespaceURI === html.NS.SVG &&
          each.name.endsWith("href") &&
          !each.value.startsWith("#"));
      if (external) {
        throw new Error(
          `<${element.tagName} ${each.name}="${each.value}"> would load a file`,
        );
      }
    }
  }
  const bodyClass = attribute(body, "class") ?? "";
  const markup = `<!doctype html>
<!-- ${pageUrl.href}, copied by fetch.ts for the dev server's post page. Licences: README.md. -->
<html lang="en">
<head><meta charset="utf-8"><title>The site's page of a post</title></head>
<body class="${bodyClass}">
${serializeOuter(blocks)}
</body>
</html>
`;
  return { markup, sheets };
}

/** `url(…)` in CSS: double-quoted, single-quoted or bare. */
const URL_FUNCTION = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^)\s'"]*))\s*\)/g;

/** `css` (from `base`) with each `url(…)` but a `data:` one replaced by
 *  `url(<nameOf(url)><its fragment>)`. */
export function localUrls(
  css: string,
  base: URL,
  nameOf: (url: URL) => string,
): string {
  return css.replaceAll(
    URL_FUNCTION,
    (whole, double?: string, single?: string, bare?: string) => {
      const value = double ?? single ?? bare ?? "";
      if (value.startsWith("data:")) return whole;
      const url = new URL(value, base);
      const fragment = url.hash;
      url.hash = "";
      return `url("${nameOf(url)}${fragment}")`;
    },
  );
}

/** `css` for one sheet among others: no `@charset` and no source map. A
 *  sheet with `@import` cannot follow another one. */
export function sheetBody(css: string, label: string): string {
  if (/@import\b/.test(css)) {
    throw new Error(`${label}: @import cannot follow another sheet`);
  }
  return css
    .replace(/^\uFEFF?@charset\s+"[^"]*";\s*/, "")
    .replaceAll(/\/\*# sourceMappingURL=[^*]*\*\//g, "");
}

async function download(url: URL): Promise<Response> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`${url.href}: ${String(response.status)}`);
  }
  return response;
}

async function copyPage(pageUrl: URL, folder: URL): Promise<void> {
  const parts = pageParts(await (await download(pageUrl)).text(), pageUrl);
  const assets = new Map<string, URL>();
  const nameOf = (url: URL): string => {
    const name = decodeURIComponent(url.pathname.split("/").at(-1) ?? "");
    const known = assets.get(name);
    if (known && known.href !== url.href) {
      throw new Error(`two files named ${name}: ${known.href}, ${url.href}`);
    }
    assets.set(name, url);
    return `assets/${name}`;
  };
  const pieces = await Promise.all(
    parts.sheets.map(async (sheet) => {
      const { label, base, css } =
        sheet.kind === "inline"
          ? { label: sheet.label, base: pageUrl, css: sheet.css }
          : {
              label: sheet.href.href,
              base: sheet.href,
              css: await (await download(sheet.href)).text(),
            };
      const local = localUrls(sheetBody(css, label), base, nameOf);
      const body =
        sheet.media === "all" ? local : `@media ${sheet.media} {\n${local}\n}`;
      return `/* ${label} */\n${body}\n`;
    }),
  );
  const site = pieces.join("");
  const files = await Promise.all(
    [...assets].map(async ([name, url]) => ({
      name,
      bytes: new Uint8Array(await (await download(url)).arrayBuffer()),
    })),
  );
  const assetFolder = new URL("assets/", folder);
  await rm(assetFolder, { recursive: true, force: true });
  await mkdir(assetFolder);
  await Promise.all([
    writeFile(new URL("post.html", folder), parts.markup),
    writeFile(
      new URL("site.css", folder),
      `/* The styles of ${pageUrl.href}, in their order in the page, copied by\n   fetch.ts. Licences: README.md. */\n${site}`,
    ),
    ...files.map(({ name, bytes }) =>
      writeFile(new URL(name, assetFolder), bytes),
    ),
  ]);
  console.log(
    `${fileURLToPath(folder)}: post.html, site.css (${String(pieces.length)} sheets), assets/: ${[...assets.keys()].join(", ")}`,
  );
}

if (import.meta.main) {
  const { positionals } = parseArgs({ allowPositionals: true });
  const [address] = positionals;
  if (positionals.length !== 1 || !address) {
    console.error(USAGE);
    process.exitCode = 2;
  } else {
    await copyPage(new URL(address), new URL(".", import.meta.url));
  }
}
