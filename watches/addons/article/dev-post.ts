// The dev server's post page (views/ArticlePage.vue, `?post`): the part as
// its blog post shows it. The page is a copy of the site's page of a post
// (theme/: its header and footer in post.html, its styles in site.css, made
// by theme/fetch.ts), with the post's title and content (post.ts) in place
// of its own; the app is hidden, and draws each figure into its box, as the
// embed build does in the post.
//
// WordPress draws some blocks on its server: here, the date and the category
// get a stand-in of their own.

/** The copy of the site's page. Not `new URL(…, import.meta.url)`: Vite
 *  would then copy the theme into the build. Here the dev server serves it
 *  as files, and nothing in the build refers to it. */
const MODULE_URL = import.meta.url;
const THEME = new URL("theme/", MODULE_URL);

/** The site's styles, added once. */
const THEME_MARK = "articleTheme";

/** The copy of the site's page of a post (theme/post.html). */
export async function postTemplate(): Promise<string> {
  const response = await fetch(new URL("post.html", THEME));
  if (!response.ok) {
    throw new Error(`theme/post.html: ${String(response.status)}`);
  }
  return response.text();
}

/** `content` with WordPress's server-drawn blocks drawn: the date (today)
 *  and the category. */
function serverBlocks(content: string, category: string): string {
  const date = new Date().toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
  return content
    .replace(
      /<!-- wp:post-date \/-->/,
      `<div class="wp-block-post-date"><time>${date}</time></div>`,
    )
    .replace(
      /<!-- wp:post-terms \{[^}]*"prefix":"([^"]*)"\} \/-->/,
      (_whole, prefix: string) =>
        `<div class="taxonomy-category wp-block-post-terms"><span class="wp-block-post-terms__prefix">${prefix}</span><a href="#" rel="tag">${category}</a></div>`,
    );
}

/** The post page in the document: `set` puts a post's title and content in
 *  it. */
export interface PostPage {
  set(title: string, content: string): void;
}

/** Make the document the site's page of a post, from `template` (the HTML
 *  of one, `postTemplate()`), with the site's styles. The app (#app) stays,
 *  hidden. */
export function showPostPage(template: string, category: string): PostPage {
  const parsed = new DOMParser().parseFromString(template, "text/html");
  if (!document.head.querySelector(`[data-${THEME_MARK}]`)) {
    const sheet = document.createElement("link");
    sheet.rel = "stylesheet";
    sheet.href = new URL("site.css", THEME).href;
    sheet.dataset[THEME_MARK] = "";
    document.head.append(sheet);
  }
  document.body.className = parsed.body.className;
  const blocks = parsed.body.querySelector(".wp-site-blocks");
  const app = document.getElementById("app");
  if (!blocks || !app)
    throw new Error("the post page: no .wp-site-blocks or #app");
  const page = document.importNode(blocks, true);
  app.before(page);
  app.hidden = true;
  const title = page.querySelector(".wp-block-post-title");
  const content = page.querySelector(".wp-block-post-content");
  if (!title || !content)
    throw new Error("the post page: no post title or content in the template");
  return {
    set(text, html) {
      title.textContent = text;
      content.innerHTML = serverBlocks(html, category);
    },
  };
}
