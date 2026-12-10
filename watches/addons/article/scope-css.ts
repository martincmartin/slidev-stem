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
 *  ("Inherited: yes"), and SVG's: a root rule drops any other property. */
const INHERITED = new Set([
  "accent-color",
  "border-collapse",
  "border-spacing",
  "caption-side",
  "caret-color",
  "clip-rule",
  "color",
  "color-interpolation",
  "color-interpolation-filters",
  "color-rendering",
  "color-scheme",
  "cursor",
  "direction",
  "dominant-baseline",
  "dynamic-range-limit",
  "empty-cells",
  "fill",
  "fill-opacity",
  "fill-rule",
  "font",
  "font-family",
  "font-feature-settings",
  "font-kerning",
  "font-language-override",
  "font-optical-sizing",
  "font-palette",
  "font-size",
  "font-size-adjust",
  "font-stretch",
  "font-style",
  "font-synthesis",
  "font-synthesis-position",
  "font-synthesis-small-caps",
  "font-synthesis-style",
  "font-synthesis-weight",
  "font-variant",
  "font-variant-alternates",
  "font-variant-caps",
  "font-variant-east-asian",
  "font-variant-emoji",
  "font-variant-ligatures",
  "font-variant-numeric",
  "font-variant-position",
  "font-variation-settings",
  "font-weight",
  "hanging-punctuation",
  "hyphenate-character",
  "hyphenate-limit-chars",
  "hyphens",
  "image-orientation",
  "image-rendering",
  "interpolate-size",
  "letter-spacing",
  "line-break",
  "line-height",
  "list-style",
  "list-style-image",
  "list-style-position",
  "list-style-type",
  "marker",
  "marker-end",
  "marker-mid",
  "marker-start",
  "math-depth",
  "math-shift",
  "math-style",
  "orphans",
  "overflow-wrap",
  "paint-order",
  "pointer-events",
  "print-color-adjust",
  "quotes",
  "ruby-align",
  "ruby-position",
  "shape-rendering",
  "stroke",
  "stroke-dasharray",
  "stroke-dashoffset",
  "stroke-linecap",
  "stroke-linejoin",
  "stroke-miterlimit",
  "stroke-opacity",
  "stroke-width",
  "tab-size",
  "text-align",
  "text-align-last",
  "text-anchor",
  "text-autospace",
  "text-decoration-skip-ink",
  "text-emphasis",
  "text-emphasis-color",
  "text-emphasis-position",
  "text-emphasis-style",
  "text-indent",
  "text-justify",
  "text-orientation",
  "text-rendering",
  "text-shadow",
  "text-size-adjust",
  "text-spacing-trim",
  "text-transform",
  "text-underline-offset",
  "text-underline-position",
  "text-wrap",
  "text-wrap-mode",
  "text-wrap-style",
  "visibility",
  "white-space",
  "white-space-collapse",
  "widows",
  "word-break",
  "word-spacing",
  "word-wrap",
  "writing-mode",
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

/** A compound that starts with the page's root, `html`, `:root`, `body` or
 *  `:host`. */
const ROOT_COMPOUND = /^(?:html|body|:root|:host)(?![\w(-])/;

/** `compound` without its `:root` and `:host` at the top level: on the root,
 *  they are the scope. One in parentheses (`:not(:root)`) stays. */
function withoutRoots(compound: string): string {
  const roots = /^:(?:root|host)(?![\w(-])/;
  let depth = 0;
  let kept = "";
  for (let index = 0; index < compound.length; index++) {
    const char = compound[index] ?? "";
    if (char === "(" || char === "[") depth++;
    else if (char === ")" || char === "]") depth--;
    const match = depth === 0 ? roots.exec(compound.slice(index)) : null;
    if (match) index += match[0].length - 1;
    else kept += char;
  }
  return kept;
}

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
  // `:host(.x)` is a shadow root's host with a class: the post has no
  // shadow root to give it, and `.scope(.x)` is not a selector
  if (first.startsWith(":host(")) {
    throw new Error(`scope-css: cannot scope "${selector}"`);
  }
  const root = ROOT_COMPOUND.exec(first);
  if (root) {
    // `html.dark:root` is the scope, with the class. The rule is on the
    // root only if nothing follows: `html.dark .panel` styles the panel,
    // and keeps all its declarations.
    const tail = withoutRoots(first.slice(root[0].length));
    return { selector: `.${scope}${tail}${rest}`, root: rest.trim() === "" };
  }
  // before a pseudo-element, which ends a compound: at the top level, not
  // in an attribute's value (`[data-x="a::b"]`). The legacy one-colon
  // forms (`:before`) need no case: the CSSOM gives them as `::before` in
  // `selectorText`, in Chromium, Firefox and WebKit
  const at =
    splitTopLevel(
      first,
      (index) => first[index] === ":" && first[index + 1] === ":",
    )[0]?.length ?? first.length;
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
/** The at-rules whose rules style elements: their rules are scoped too. */
const GROUPING = /^@(?:media|supports|layer|container|starting-style)\b/;
/** The at-rules that name things (a font, an animation, a property), and
 *  style no element: kept as they are. */
const NAMING =
  /^@(?:font-face|keyframes|-webkit-keyframes|property|font-feature-values|font-palette-values|counter-style)\b/;

function hasRules(rule: CssRule): rule is CssRule & { cssRules: CssRuleList } {
  return "cssRules" in rule;
}

/** An at-rule's text, scoped to the class `scope`. Any at-rule that is
 *  neither in `GROUPING` nor in `NAMING` is an error (`@scope`, a new kind):
 *  kept as it is, it would style the whole post. */
function scopeAtRule(rule: CssRule, scope: string): string {
  const text = rule.cssText;
  // it would style the post's print (and a CSSPageRule has a selectorText)
  if (text.startsWith("@page")) return "";
  if (GROUPING.test(text)) {
    // `@layer a, b;` names the layers, and has no rules
    if (!hasRules(rule)) return text;
    const header = text.slice(0, text.indexOf("{"));
    const inner = scopeRules(rule.cssRules, scope);
    return inner === "" ? "" : `${header}{${inner}}`;
  }
  if (NAMING.test(text)) return text;
  throw new Error(`scope-css: cannot scope ${text.slice(0, 80)}`);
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

/** The style sheet `css`, scoped to the deck's boxes (`SCOPE_CLASS`). In a
 *  browser only: the browser parses `css`. */
export function scopedCss(css: string): string {
  const parsed = new CSSStyleSheet();
  parsed.replaceSync(css);
  return scopeRules(parsed.cssRules, SCOPE_CLASS);
}

/** The text of `rules`, scoped to the class `scope`. */
export function scopeRules(rules: CssRuleList, scope: string): string {
  let text = "";
  for (const rule of rules) {
    if (rule.cssText.startsWith("@")) {
      text += scopeAtRule(rule, scope);
    } else if (isStyleRule(rule)) {
      const scoped = selectorsOf(rule.selectorText).map((each) =>
        scopeSelector(each, scope),
      );
      // nested rules (CSS nesting) are relative to this one's selector
      const nested = [...(rule.cssRules ?? [])]
        .map((each) => each.cssText)
        .join("");
      // a rule nested in one on the root styles what is in the root: the
      // root's rule keeps only what inherits, so it cannot hold it
      if (nested !== "" && scoped.some((each) => each.root)) {
        throw new Error(
          `scope-css: cannot scope rules nested in ${rule.selectorText}`,
        );
      }
      for (const root of [false, true]) {
        const selectors = scoped.filter((each) => each.root === root);
        if (selectors.length === 0) continue;
        const kept = declarations(rule.style.cssText, root);
        if (kept === "" && (root || nested === "")) continue;
        // `html` and `body` are both the scope: name it once
        const names = [...new Set(selectors.map((each) => each.selector))];
        text += `${names.join(",")}{${kept}${nested}}`;
      }
    } else {
      throw new Error(
        `scope-css: not a style rule: ${rule.cssText.slice(0, 80)}`,
      );
    }
  }
  return text;
}
