// The dev server's post page (views/ArticlePage.vue, ./dev-post.ts): the deck's
// CSS scoped to its boxes, as the embed build scopes its files
// (setup/main.ts), so that it does not style the theme's page. In dev, Vite
// adds each CSS module as a `<style data-vite-dev-id>` element, rewrites its
// text at each change, and removes it when the module goes. Each such element
// is turned off, and a scoped copy follows it. The copies are adopted style
// sheets, as in the embed build: they come after the page's own styles (the
// site's, the post's), as in the post.
import { SCOPE_CLASS, scopeRules } from "./scope-css.ts";

const VITE_STYLE = "style[data-vite-dev-id]";

/** Scope the deck's styles in the page, now and at each change. Returns a
 *  function that stops: it removes the copies, and turns the deck's styles
 *  back on. */
export function scopeDevStyles(): () => void {
  /** Each Vite style's scoped copy. */
  const copies = new Map<HTMLStyleElement, CSSStyleSheet>();
  /** Every copy made, to take out of the page's adopted sheets. */
  const made = new Set<CSSStyleSheet>();
  /** The adopted sheets: the page's own, then the copies in the order of
   *  their styles in the document. */
  const adopt = (): void => {
    const ordered = [
      ...document.querySelectorAll<HTMLStyleElement>(VITE_STYLE),
    ].flatMap((style) => copies.get(style) ?? []);
    document.adoptedStyleSheets = [
      ...document.adoptedStyleSheets.filter((sheet) => !made.has(sheet)),
      ...ordered,
    ];
  };
  const scope = (style: HTMLStyleElement): void => {
    style.media = "not all";
    const parsed = new CSSStyleSheet();
    parsed.replaceSync(style.textContent);
    let copy = copies.get(style);
    if (!copy) {
      copy = new CSSStyleSheet();
      copies.set(style, copy);
      made.add(copy);
    }
    copy.replaceSync(scopeRules(parsed.cssRules, SCOPE_CLASS));
  };
  for (const style of document.querySelectorAll<HTMLStyleElement>(VITE_STYLE))
    scope(style);
  adopt();
  const observer = new MutationObserver((records) => {
    for (const record of records) {
      const target =
        record.target instanceof HTMLStyleElement
          ? record.target
          : record.target.parentElement;
      if (target instanceof HTMLStyleElement && target.matches(VITE_STYLE))
        scope(target);
      for (const node of record.addedNodes) {
        if (node instanceof HTMLStyleElement && node.matches(VITE_STYLE))
          scope(node);
      }
      for (const node of record.removedNodes) {
        if (node instanceof HTMLStyleElement) copies.delete(node);
      }
    }
    adopt();
  });
  observer.observe(document.head, {
    childList: true,
    subtree: true,
    characterData: true,
  });
  return () => {
    observer.disconnect();
    for (const style of copies.keys()) style.removeAttribute("media");
    copies.clear();
    adopt();
  };
}
