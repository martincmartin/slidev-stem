// The site's page of a post (post.html) with a post in it, as a file: the
// local posts and the mock post (wordpress/local-posts.ts,
// wordpress/mock-post.ts). Node only. The dev server's post
// page does the same in its document (../dev-post.ts).
import {
  defaultTreeAdapter as tree,
  html,
  parse,
  parseFragment,
  serialize,
} from "parse5";
import type { DefaultTreeAdapterMap } from "parse5";

type ParentNode = DefaultTreeAdapterMap["parentNode"];
type Element = DefaultTreeAdapterMap["element"];

export function attribute(element: Element, name: string): string | undefined {
  return element.attrs.find((each) => each.name === name)?.value;
}

export function hasClass(element: Element, name: string): boolean {
  return (attribute(element, "class") ?? "").split(/\s+/).includes(name);
}

/** The elements under `parent`, in document order. */
export function elementsUnder(parent: ParentNode): Element[] {
  return parent.childNodes.flatMap((child) =>
    tree.isElementNode(child) ? [child, ...elementsUnder(child)] : [],
  );
}

/** A post to put in the site's page. */
export interface PagePost {
  readonly title: string;
  /** The post's content, as WordPress serves it (`withServerBlocks`). */
  readonly content: string;
  /** The address of the site's styles (site.css), from the page. */
  readonly stylesheet: string;
}

/** The site's page `template` (post.html) with `post` in it: its title in
 *  the page's and the post's, its content, and the site's styles. */
export function postPage(template: string, post: PagePost): string {
  const document = parse(template);
  const all = elementsUnder(document);
  const find = (test: (element: Element) => boolean, what: string): Element => {
    const found = all.find(test);
    if (!found) throw new Error(`the site's page has no ${what}`);
    return found;
  };
  const head = find((element) => element.tagName === "head", "<head>");
  const pageTitle = find((element) => element.tagName === "title", "<title>");
  const title = find(
    (element) => hasClass(element, "wp-block-post-title"),
    "post title",
  );
  const content = find(
    (element) => hasClass(element, "wp-block-post-content"),
    "post content",
  );
  for (const element of [pageTitle, title, content]) {
    for (const child of [...element.childNodes]) tree.detachNode(child);
  }
  tree.insertText(pageTitle, post.title);
  tree.insertText(title, post.title);
  for (const node of [...parseFragment(post.content).childNodes]) {
    tree.detachNode(node);
    tree.appendChild(content, node);
  }
  tree.appendChild(
    head,
    tree.createElement("link", html.NS.HTML, [
      { name: "rel", value: "stylesheet" },
      { name: "href", value: post.stylesheet },
    ]),
  );
  return serialize(document);
}
