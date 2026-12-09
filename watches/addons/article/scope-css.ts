// The deck's CSS, scoped to its boxes in another page: the embed build, whose
// figures a blog post shows in its own page (../../docs/article.md, "The
// figures in another page"). The deck's CSS styles `html`, `body` and every
// element; in the post, those are the post's. So each rule applies only to an
// element with the scope's class, or inside one:
//
// - A selector's first compound gets `:is(.scope, .scope *)`: the scope or
//   an element in it. So `:where(.palette-ledger) .slidev-layout` still
//   matches with the palette's class on the scope itself.
// - A compound of `html`, `:root`, `body` or `:host` is the scope: `html.dark`
//   is `.scope.dark`. A rule on the root itself keeps only the properties
//   that inherit: the others (a height, a background, a margin) styled the
//   page's own box, and would style each figure's box instead. A rule on what
//   is in the root (`html.dark .panel`) keeps all.
//
// The browser parses the CSS (CSSOM), so this needs no parser of its own: it
// walks the rules, and writes the scoped CSS as text.

/** The properties that inherit, which a rule on the page's root passes on to
 *  the figures. A custom property (`--x`) inherits too. CSS's property index
 *  ("Inherited: yes"), for the properties that the deck's CSS sets. */
const INHERITED = new Set([
  "border-collapse",
  "border-spacing",
  "caption-side",
  "color",
  "color-scheme",
  "cursor",
  "direction",
  "empty-cells",
  "font",
  "font-family",
  "font-feature-settings",
  "font-kerning",
  "font-optical-sizing",
  "font-size",
  "font-size-adjust",
  "font-stretch",
  "font-style",
  "font-synthesis",
  "font-variant",
  "font-variant-ligatures",
  "font-variant-numeric",
  "font-variation-settings",
  "font-weight",
  "hyphens",
  "letter-spacing",
  "line-height",
  "list-style",
  "list-style-image",
  "list-style-position",
  "list-style-type",
  "overflow-wrap",
  "print-color-adjust",
  "quotes",
  "tab-size",
  "text-align",
  "text-indent",
  "text-rendering",
  "text-shadow",
  "text-size-adjust",
  "text-transform",
  "visibility",
  "white-space",
  "word-break",
  "word-spacing",
  "-moz-osx-font-smoothing",
  "-webkit-font-smoothing",
  "-webkit-print-color-adjust",
  "-webkit-tap-highlight-color",
  "-webkit-text-size-adjust",
]);

/** Whether a rule on the page's root passes `property` on to the figures. */
export function inherits(property: string): boolean {
  return property.startsWith("--") || INHERITED.has(property);
}

/** The pieces of `text` at its top level, split at each `separator` that is
 *  outside brackets, parentheses and quotes. */
function splitTopLevel(text: string, isSeparator: (at: number) => boolean) {
  const pieces: string[] = [];
  let depth = 0;
  let quote: string | null = null;
  let start = 0;
  for (let index = 0; index < text.length; index++) {
    const char = text[index] ?? "";
    if (quote !== null) {
      if (char === "\\") index++;
      else if (char === quote) quote = null;
    } else if (char === '"' || char === "'") quote = char;
    else if (char === "(" || char === "[") depth++;
    else if (char === ")" || char === "]") depth--;
    else if (depth === 0 && isSeparator(index)) {
      pieces.push(text.slice(start, index));
      start = index + 1;
    }
  }
  pieces.push(text.slice(start));
  return pieces;
}

/** The class of each element that the embed build's CSS styles, and of
 *  what is in it: #app and the post's boxes. The post's loader gives it to
 *  #app (the WordPress tool imports it from here). */
export const SCOPE_CLASS = "deck-scope";

/** A selector list's selectors: `a, b:is(c, d)` is `a` and `b:is(c, d)`. */
export function selectorsOf(list: string): string[] {
  return splitTopLevel(list, (at) => list[at] === ",").map((each) =>
    each.trim(),
  );
}

/** Where the first compound of a selector ends: at its first combinator
 *  (white space, `>`, `+`, `~`) outside brackets and parentheses. */
function firstCompoundEnd(selector: string): number {
  const first = splitTopLevel(selector, (at) =>
    /[\s>+~]/.test(selector[at] ?? ""),
  )[0];
  return (first ?? selector).length;
}

/** A compound that is the page's root, `html`, `:root`, `body` or `:host`,
 *  with what follows it in the compound. */
const ROOT_COMPOUND = /^(?:html|body|:root|:host)(?![\w-])((?:[^\s>+~])*)$/;

/** A scoped selector, and whether it was on the page's root. */
export interface ScopedSelector {
  readonly selector: string;
  readonly root: boolean;
}

/** `selector`, one of a list, scoped to the class `scope`. */
export function scopeSelector(selector: string, scope: string): ScopedSelector {
  const end = firstCompoundEnd(selector);
  const first = selector.slice(0, end);
  const rest = selector.slice(end);
  const root = ROOT_COMPOUND.exec(first);
  if (root) {
    // `html.dark:root` is the scope, with the class. The rule is on the
    // root only if nothing follows: `html.dark .panel` styles the panel,
    // and keeps all its declarations.
    const tail = (root[1] ?? "").replaceAll(/:root|:host/g, "");
    return { selector: `.${scope}${tail}${rest}`, root: rest.trim() === "" };
  }
  // before a pseudo-element, which ends a compound
  const pseudo = first.indexOf("::");
  const at = pseudo === -1 ? first.length : pseudo;
  const within = `:is(.${scope},.${scope} *)`;
  return {
    selector: `${first.slice(0, at)}${within}${first.slice(at)}${rest}`,
    root: false,
  };
}

/** What this needs of a CSS rule in the browser's CSSOM. */
interface CssRule {
  readonly cssText: string;
}
interface CssStyleRule extends CssRule {
  readonly selectorText: string;
  readonly style: { readonly cssText: string };
  readonly cssRules?: CssRuleList;
}
/** A `CSSRuleList`, which a browser can iterate. */
type CssRuleList = Iterable<CssRule>;

function isStyleRule(rule: CssRule): rule is CssStyleRule {
  return "selectorText" in rule && "style" in rule;
}
/** The at-rules whose rules style elements: their rules are scoped too.
 *  Others with rules of their own (`@keyframes`) are kept as they are. */
const GROUPING = /^@(?:media|supports|layer|container|starting-style)\b/;

function isGroupingRule(
  rule: CssRule,
): rule is CssRule & { cssRules: CssRuleList } {
  return "cssRules" in rule && GROUPING.test(rule.cssText);
}

/** A rule's declarations as text: all, or only those that inherit. From
 *  the declaration block's own text: a longhand of a shorthand that uses
 *  `var()` reads as "" (CSSOM's pending substitution), so a walk of the
 *  longhands would lose the shorthand. */
export function declarations(cssText: string, onlyInherited: boolean): string {
  if (!onlyInherited) return cssText.trim();
  return splitTopLevel(cssText, (at) => cssText[at] === ";")
    .map((each) => each.trim())
    .filter((each) => {
      const name = each.slice(0, each.indexOf(":")).trim();
      return each.includes(":") && inherits(name);
    })
    .join("; ");
}

/** The text of `rules`, scoped to the class `scope`. */
export function scopeRules(rules: CssRuleList, scope: string): string {
  let text = "";
  for (const rule of rules) {
    if (isStyleRule(rule)) {
      const scoped = selectorsOf(rule.selectorText).map((each) =>
        scopeSelector(each, scope),
      );
      // nested rules (CSS nesting) are relative to this one's selector
      const nested = [...(rule.cssRules ?? [])]
        .map((each) => each.cssText)
        .join("");
      for (const root of [false, true]) {
        const selectors = scoped.filter((each) => each.root === root);
        if (selectors.length === 0) continue;
        const kept = declarations(rule.style.cssText, root);
        if (kept === "" && (root || nested === "")) continue;
        // `html` and `body` are both the scope: name it once
        const names = [...new Set(selectors.map((each) => each.selector))];
        text += `${names.join(",")}{${kept}${root ? "" : nested}}`;
      }
    } else if (isGroupingRule(rule)) {
      // @media, @supports, @layer, @container: the same rules, inside it
      const header = rule.cssText.slice(0, rule.cssText.indexOf("{"));
      const inner = scopeRules(rule.cssRules, scope);
      if (inner !== "") text += `${header}{${inner}}`;
    } else if (!rule.cssText.startsWith("@page")) {
      // @font-face, @keyframes, @property and the like name things: they
      // style no element. @page would style the post's print.
      text += rule.cssText;
    }
  }
  return text;
}
