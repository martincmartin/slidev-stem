// The dev server's post page (views/ArticlePage.vue): the part as
// its blog post shows it. The page is a copy of the site's page of a post
// (theme/: its header and footer in post.html, its styles in site.css, made
// by theme/fetch.ts), with the post's title and content (post.ts) in place
// of its own; the app is hidden, and draws each figure into its box, as the
// embed build does in the post.
//
// WordPress draws some blocks on its server: here, the date and the category
// get a stand-in of their own.

import { postDate, withServerBlocks } from "./post.ts";

/** The copy of the site's page. Not `new URL(…, import.meta.url)`: Vite
 *  would then copy the theme into the build. Here the dev server serves it
 *  as files, and nothing in the build refers to it. */
const MODULE_URL = import.meta.url;
const THEME = new URL("theme/", MODULE_URL);

/** The copy of the site's page of a post (theme/post.html). */
export async function postTemplate(): Promise<string> {
  const response = await fetch(new URL("post.html", THEME));
  if (!response.ok) {
    throw new Error(`theme/post.html: ${String(response.status)}`);
  }
  return response.text();
}

/** The post page in the document: `set` puts a post's title and content in
 *  it, and `remove` gives the document back as it was. A second `remove`
 *  does nothing, and `set` after `remove` is an error. */
export interface PostPage {
  set(title: string, content: string): void;
  remove(): void;
}

/** Make the document the site's page of a post, from `template` (the HTML
 *  of one, `postTemplate()`), with the site's styles, once they have loaded:
 *  as in the post, its script then measures the styled page. The app (#app)
 *  stays, hidden. */
export async function showPostPage(
  template: string,
  category: string,
): Promise<PostPage> {
  const parsed = new DOMParser().parseFromString(template, "text/html");
  const blocks = parsed.body.querySelector(".wp-site-blocks");
  const app = document.getElementById("app");
  if (!blocks || !app)
    throw new Error("the post page: no .wp-site-blocks or #app");
  const page = document.importNode(blocks, true);
  const title = page.querySelector(".wp-block-post-title");
  const content = page.querySelector(".wp-block-post-content");
  if (!title || !content)
    throw new Error("the post page: no post title or content in the template");
  const sheet = document.createElement("link");
  sheet.rel = "stylesheet";
  sheet.href = new URL("site.css", THEME).href;
  await new Promise<void>((resolve, reject) => {
    sheet.addEventListener("load", () => {
      resolve();
    });
    sheet.addEventListener("error", () => {
      sheet.remove();
      reject(new Error("theme/site.css did not load"));
    });
    document.head.append(sheet);
  });
  const bodyClass = document.body.className;
  document.body.className = parsed.body.className;
  app.before(page);
  app.hidden = true;
  let removed = false;
  return {
    set(text, html) {
      if (removed) throw new Error("the post page is removed");
      title.textContent = text;
      content.innerHTML = withServerBlocks(
        html,
        category,
        postDate(new Date()),
      );
    },
    remove() {
      if (removed) return;
      removed = true;
      page.remove();
      sheet.remove();
      document.body.className = bodyClass;
      app.hidden = false;
    },
  };
}
