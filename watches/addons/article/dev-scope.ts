// The dev server's post page (views/ArticlePage.vue, ./dev-post.ts): the deck's
// CSS scoped to its boxes, as the embed build scopes its files
// (setup/main.ts), so that it does not style the theme's page. In dev, Vite
// adds each CSS module as a `<style data-vite-dev-id>` element, and rewrites
// its text at each change. Each such element is turned off, and a scoped copy
// follows its text.
import { SCOPE_CLASS, scopeRules } from "./scope-css.ts";

const VITE_STYLE = "style[data-vite-dev-id]";

/** Scope the deck's styles in the page, now and at each change. Returns a
 *  function that stops following the changes. */
export function scopeDevStyles(): () => void {
  const copies = new Map<HTMLStyleElement, HTMLStyleElement>();
  const scope = (style: HTMLStyleElement): void => {
    style.media = "not all";
    const parsed = new CSSStyleSheet();
    parsed.replaceSync(style.textContent);
    let copy = copies.get(style);
    if (!copy) {
      copy = document.createElement("style");
      copy.dataset["articleScoped"] = style.dataset["viteDevId"] ?? "";
      style.after(copy);
      copies.set(style, copy);
    }
    copy.textContent = scopeRules(parsed.cssRules, SCOPE_CLASS);
  };
  for (const style of document.querySelectorAll<HTMLStyleElement>(VITE_STYLE))
    scope(style);
  const observer = new MutationObserver((records) => {
    const changed = new Set<HTMLStyleElement>();
    for (const record of records) {
      const target =
        record.target instanceof HTMLStyleElement
          ? record.target
          : record.target.parentElement;
      if (target instanceof HTMLStyleElement && target.matches(VITE_STYLE))
        changed.add(target);
      for (const node of record.addedNodes) {
        if (node instanceof HTMLStyleElement && node.matches(VITE_STYLE))
          changed.add(node);
      }
    }
    for (const style of changed) scope(style);
  });
  observer.observe(document.head, {
    childList: true,
    subtree: true,
    characterData: true,
  });
  return () => {
    observer.disconnect();
  };
}
