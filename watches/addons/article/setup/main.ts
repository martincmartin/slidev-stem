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
// - THE HEAD. Slidev's head manager (unhead) writes the page's <title> and
//   <html>'s attributes: in the post, they are the post's. This stops its
//   writes.
//
// In any other build, it does nothing.
import { defineAppSetup } from "@slidev/types";
import { inject } from "vue";
import { scopeRules } from "../scope-css.ts";

/** The class of each element that the deck's CSS styles, and of what is in
 *  it: #app and the post's boxes. The post's loader gives it to #app. */
export const SCOPE_CLASS = "deck-scope";

/** What this needs of unhead: its hooks (hookable's `hook`). */
interface HookableHead {
  readonly hooks: {
    hook(
      name: "dom:beforeRender",
      run: (context: { shouldRender: boolean }) => void,
    ): unknown;
  };
}
function isHookableHead(value: unknown): value is HookableHead {
  if (typeof value !== "object" || value === null || !("hooks" in value))
    return false;
  const hooks: unknown = value.hooks;
  return (
    typeof hooks === "object" &&
    hooks !== null &&
    "hook" in hooks &&
    typeof hooks.hook === "function"
  );
}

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
  await router.replace(`/article/${part}/`);
  // unhead provides itself under this key: not a public API of Slidev's
  const head: unknown = app.runWithContext(() => inject("usehead", null));
  if (!isHookableHead(head))
    throw new Error("no head manager (unhead) to stop writing the page's head");
  head.hooks.hook("dom:beforeRender", (context) => {
    context.shouldRender = false;
  });
  const styles = root?.dataset["articleStyles"];
  const urls = (styles ?? "").split(" ").filter((url) => url !== "");
  const sheets = await Promise.all(urls.map(scopedSheet));
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, ...sheets];
});
