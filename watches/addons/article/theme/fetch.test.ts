// The copy of the site's page of a post: nothing in it loads or sends.

import assert from "node:assert/strict";
import { test } from "node:test";
import { localUrls, pageParts, sheetBody } from "./fetch.ts";

const PAGE = new URL("https://example.com/2026/12/08/a-post/");

const page = (blocks: string): string => `<!doctype html><html><head>
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="/a.css" media="all">
<style id="first">p { color: red }</style>
<script src="/x.js"></script>
</head><body class="single postid-1"><div class="wp-site-blocks">${blocks}</div>
<link rel="stylesheet" href="https://cdn.example.com/b.css" media="print">
</body></html>`;

const CONTENT = `<div class="entry-content wp-block-post-content"><p>Old</p><style>.own {}</style></div>`;

test("the sheets come in the page's order, with their media, but the post's own", () => {
  const { sheets } = pageParts(page(CONTENT), PAGE);
  assert.deepEqual(
    sheets.map((sheet) =>
      sheet.kind === "link"
        ? `${sheet.href.href} ${sheet.media}`
        : `${sheet.label} ${sheet.css}`,
    ),
    [
      "https://example.com/a.css all",
      '<style id="first"> p { color: red }',
      "https://cdn.example.com/b.css print",
    ],
  );
});

test("the markup keeps the site blocks and the body's class, and empties the post", () => {
  const { markup } = pageParts(
    page(
      `<header>Site</header><h1 class="wp-block-post-title">Old title</h1>${CONTENT}`,
    ),
    PAGE,
  );
  assert.match(markup, /<body class="single postid-1">/);
  assert.match(markup, /<header>Site<\/header>/);
  assert.match(
    markup,
    /<div class="entry-content wp-block-post-content"><\/div>/,
  );
  assert.doesNotMatch(markup, /Old<|\.own|<script|<link|<style/);
});

test("nothing in the markup loads or sends", () => {
  const { markup } = pageParts(
    page(
      `<img src="/a.png"><iframe src="/f"></iframe><noscript><img src="/n.png"></noscript>
      <form action="https://example.com/wp-comments-post.php" method="post"><input type="hidden" name="nonce" value="1"><input name="author"></form>
      ${CONTENT}`,
    ),
    PAGE,
  );
  assert.doesNotMatch(markup, /<img|<iframe|action=|nonce/);
  assert.match(markup, /<form method="post"><input name="author"><\/form>/);
});

test("a file that would still load is an error", () => {
  assert.throws(
    () =>
      pageParts(
        page(`<div style="background: url(/x.png)"></div>${CONTENT}`),
        PAGE,
      ),
    /would load a file/,
  );
  assert.throws(
    () => pageParts(page(`<svg><image href="/x.png"/></svg>${CONTENT}`), PAGE),
    /would load a file/,
  );
});

test("the markup keeps the page's viewport", () => {
  const { markup } = pageParts(page(CONTENT), PAGE);
  assert.match(
    markup,
    /<meta name="viewport" content="width=device-width, initial-scale=1">/,
  );
  assert.throws(
    () =>
      pageParts(page(CONTENT).replace(/<meta name="viewport"[^>]*>/, ""), PAGE),
    /no <meta name="viewport">/,
  );
});

test("a page with no post content is an error", () => {
  assert.throws(
    () => pageParts(page("<p>No post</p>"), PAGE),
    /no .wp-site-blocks or post content/,
  );
});

test("each url() but data: or #id points at the local copy, with its fragment", () => {
  const named: string[] = [];
  const css = localUrls(
    `a { b: url("../fonts/x.eot?v=1#iefix") } c { d: url('/e.woff2') } f { g: url(h.png) } i { j: url("data:image/svg+xml;utf8,<svg a='1'/>") } k { filter: url(#wp-duotone-l) }`,
    new URL("https://example.com/css/site.css"),
    (url) => {
      named.push(url.href);
      return `assets/${url.pathname.split("/").at(-1) ?? ""}`;
    },
  );
  assert.equal(
    css,
    `a { b: url("assets/x.eot#iefix") } c { d: url("assets/e.woff2") } f { g: url("assets/h.png") } i { j: url("data:image/svg+xml;utf8,<svg a='1'/>") } k { filter: url(#wp-duotone-l) }`,
  );
  assert.deepEqual(named, [
    "https://example.com/fonts/x.eot?v=1",
    "https://example.com/e.woff2",
    "https://example.com/css/h.png",
  ]);
});

test("a sheet loses its @charset and source map, and cannot @import", () => {
  assert.equal(
    sheetBody(
      '@charset "UTF-8";\na{}\n/*# sourceMappingURL=a.css.map */',
      "a.css",
    ),
    "a{}\n",
  );
  assert.throws(() => sheetBody('@import url("b.css");', "a.css"), /@import/);
});
