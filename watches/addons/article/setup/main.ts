// The embed build, a guest in a blog post's page (../views/ArticlePage.vue;
// ../../../docs/article.md, "The figures in another page"). Before the app
// mounts:
//
// - THE CSS. The post's loader names the build's style sheets on #app
//   (`data-article-styles`). This fetches them, scopes them to the deck's
//   boxes (../scope-css.ts), and adds them to the page. The build's own
//   <link>s are not in the post: they would style the whole page.
// - THE ROUTE. The memory router starts at the slides (`/1`): this goes to
//   the article page of the post's part, which the loader puts on #app
//   (`data-article-part`). Not a route of its own for `/`: Slidev's `/`
//   wins over it.
// - THE HEAD. Slidev's head manager (unhead, ../head.ts) writes the page's
//   <title> and <html>'s attributes: in the post, they are the post's. This
//   stops its writes.
//
// In any other build, it does nothing.
import { defineAppSetup } from "@slidev/types";
import { injectHead } from "../head.ts";
import { SCOPE_CLASS, scopeRules } from "../scope-css.ts";

/** A style sheet at `url`, scoped to the deck's boxes. */
async function scopedSheet(url: string): Promise<CSSStyleSheet> {
  const response = await fetch(url);
  if (!response.ok)
    throw new Error(
      `${url}: ${String(response.status)} ${response.statusText}`,
    );
  const parsed = new CSSStyleSheet();
  parsed.replaceSync(await response.text());
  const scoped = new CSSStyleSheet();
  scoped.replaceSync(scopeRules(parsed.cssRules, SCOPE_CLASS));
  return scoped;
}

export default defineAppSetup(async ({ app, router }) => {
  if (!import.meta.env.ARTICLE_EMBED) return;
  const root = document.getElementById("app");
  const part = root?.dataset["articlePart"];
  if (part === undefined || !/^\d+$/.test(part))
    throw new Error(`the post names no part on #app: ${String(part)}`);
  const styles = root?.dataset["articleStyles"];
  const urls = (styles ?? "").split(" ").filter((url) => url !== "");
  // the style sheets load while the router loads the page's code
  const [sheets] = await Promise.all([
    Promise.all(urls.map(scopedSheet)),
    router.replace(`/article/${part}/`),
  ]);
  const head = app.runWithContext(injectHead);
  head.hooks.hook("dom:beforeRender", (context) => {
    context.shouldRender = false;
  });
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, ...sheets];
});
