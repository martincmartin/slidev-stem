// The deck's CSS, scoped to its boxes in another page.

import assert from "node:assert/strict";
import { test } from "node:test";
import {
  declarations,
  inherits,
  scopeRules,
  scopeSelector,
  selectorsOf,
} from "./scope-css.ts";

test("a selector list splits at its top-level commas only", () => {
  assert.deepEqual(selectorsOf("a, b:is(c, d), [x=','] e"), [
    "a",
    "b:is(c, d)",
    "[x=','] e",
  ]);
});

test("a selector's first compound is the scope or in it", () => {
  assert.equal(scopeSelector(".a > .b", "s").selector, ".a:is(.s,.s *) > .b");
  // the palette's class may be on the scope itself
  assert.equal(
    scopeSelector(":where(.palette-ledger) .slidev-layout", "s").selector,
    ":where(.palette-ledger):is(.s,.s *) .slidev-layout",
  );
  // a pseudo-element ends its compound
  assert.equal(
    scopeSelector("input::-webkit-slider-thumb", "s").selector,
    "input:is(.s,.s *)::-webkit-slider-thumb",
  );
  assert.equal(
    scopeSelector("::selection", "s").selector,
    ":is(.s,.s *)::selection",
  );
});

test("the page's root is the scope", () => {
  for (const [selector, scoped] of [
    ["html", ".s"],
    [":root", ".s"],
    ["body", ".s"],
    ["html.dark:root", ".s.dark"],
  ] as const) {
    assert.deepEqual(scopeSelector(selector, "s"), {
      selector: scoped,
      root: true,
    });
  }
  // a rule on what is in the root styles that, not the root
  for (const [selector, scoped] of [
    ["html:not(.dark) .shiki", ".s:not(.dark) .shiki"],
    ["html>.katex-tag", ".s>.katex-tag"],
    ["body > .x", ".s > .x"],
  ] as const) {
    assert.deepEqual(scopeSelector(selector, "s"), {
      selector: scoped,
      root: false,
    });
  }
  // a name that starts with a root's is not a root
  assert.equal(scopeSelector("html-thing", "s").root, false);
  assert.equal(scopeSelector("bodyguard", "s").root, false);
});

test("a rule on the root keeps only what inherits", () => {
  assert.ok(inherits("--palette-ink"));
  assert.ok(inherits("font-family"));
  assert.ok(!inherits("height"));
  assert.equal(
    declarations(
      'width: 100%; height: 100vh; font-family: "A; B", sans-serif; --x: var(--y); background: red',
      true,
    ),
    'font-family: "A; B", sans-serif; --x: var(--y)',
  );
  // any other rule keeps all, also a shorthand with var()
  assert.equal(
    declarations("border: 1px solid var(--palette-border);", false),
    "border: 1px solid var(--palette-border);",
  );
});

/** A CSSOM rule, as the browser gives it. */
function styleRule(selectorText: string, cssText: string) {
  return {
    selectorText,
    style: { cssText },
    cssText: `${selectorText} { ${cssText} }`,
  };
}

test("a sheet's rules are scoped, split where a list mixes the root", () => {
  const rules = [
    styleRule("html, body, #app", "height: 100vh; color: red;"),
    styleRule("html.dark .panel", "background: black; color: white;"),
    {
      cssText: "@media (width < 10px) { .a { color: blue; } }",
      cssRules: [styleRule(".a", "color: blue;")],
    },
    {
      cssText: "@keyframes spin { 0% { rotate: 0deg; } }",
      cssRules: [{ cssText: "0% { rotate: 0deg; }" }],
    },
    { cssText: "@font-face { font-family: X; src: url(x.woff2); }" },
    { cssText: "@page { margin: 0; }" },
  ];
  assert.equal(
    scopeRules(rules, "s"),
    "#app:is(.s,.s *){height: 100vh; color: red;}" +
      ".s{color: red}" +
      ".s.dark .panel{background: black; color: white;}" +
      "@media (width < 10px) {.a:is(.s,.s *){color: blue;}}" +
      "@keyframes spin { 0% { rotate: 0deg; } }" +
      "@font-face { font-family: X; src: url(x.woff2); }",
  );
});

test("a selector's root and pseudo-element are found at its top level", () => {
  assert.deepEqual(scopeSelector("html:not(.a .b) .c", "s"), {
    selector: ".s:not(.a .b) .c",
    root: false,
  });
  assert.deepEqual(scopeSelector("body:has(> .modal) .x", "s"), {
    selector: ".s:has(> .modal) .x",
    root: false,
  });
  assert.deepEqual(scopeSelector(":root:not(.dark)", "s"), {
    selector: ".s:not(.dark)",
    root: true,
  });
  assert.equal(
    scopeSelector('[data-x="a::b"]::before', "s").selector,
    '[data-x="a::b"]:is(.s,.s *)::before',
  );
  // a shadow root's host with a class: the post has none
  assert.throws(() => scopeSelector(":host(.x) .y", "s"), /cannot scope/);
});

test("an at-rule that the scoper does not know is an error", () => {
  // a CSSPageRule has a selectorText and a style, as a style rule does
  const page = {
    selectorText: "",
    style: { cssText: "margin: 0px;" },
    cssText: "@page { margin: 0px; }",
  };
  const layers = { cssText: "@layer base, slides;" };
  assert.equal(scopeRules([page, layers], "s"), "@layer base, slides;");
  const scoped = {
    cssText: "@scope (.card) { p { margin: 0px; } }",
    cssRules: [styleRule("p", "margin: 0px;")],
  };
  assert.throws(() => scopeRules([scoped], "s"), /cannot scope @scope/);
});

test("a rule nested in one on the root is an error; elsewhere it stays", () => {
  const nestedIn = (selectorText: string) => ({
    ...styleRule(selectorText, "color: red;"),
    cssRules: [{ cssText: "& .x { color: blue; }" }],
  });
  assert.throws(() => scopeRules([nestedIn("html")], "s"), /nested in html/);
  assert.throws(() => scopeRules([nestedIn("html, .a")], "s"), /nested/);
  assert.equal(
    scopeRules([nestedIn(".a")], "s"),
    ".a:is(.s,.s *){color: red;& .x { color: blue; }}",
  );
});

test("a root rule keeps an inherited property that the deck does not set yet", () => {
  for (const property of ["accent-color", "caret-color", "fill", "text-wrap"]) {
    assert.ok(inherits(property), property);
  }
  assert.ok(!inherits("margin"));
});
