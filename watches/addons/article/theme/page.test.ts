// The site's page with a post in it, as a file.

import assert from "node:assert/strict";
import { test } from "node:test";
import { postPage } from "./page.ts";

const TEMPLATE = `<!doctype html><html><head><meta charset="utf-8"><title>Old</title></head>
<body class="single"><div class="wp-site-blocks"><header>Site</header>
<h1 class="wp-block-post-title">Old title</h1>
<div class="entry-content wp-block-post-content"></div></div></body></html>`;

test("the post's title and content go into the page, with the site's styles", () => {
  const page = postPage(TEMPLATE, {
    title: "A <b> title",
    content:
      "<!-- wp:html --><p>One</p><script>run()</script><!-- /wp:html -->",
    date: new Date(2026, 0, 1),
    stylesheet: "../theme/site.css",
  });
  assert.match(page, /<title>A &lt;b&gt; title<\/title>/);
  assert.match(page, /<h1 class="wp-block-post-title">A &lt;b&gt; title<\/h1>/);
  assert.match(
    page,
    /<div class="entry-content wp-block-post-content"><!-- wp:html --><p>One<\/p><script>run\(\)<\/script><!-- \/wp:html --><\/div>/,
  );
  assert.match(
    page,
    /<link rel="stylesheet" href="\.\.\/theme\/site\.css"><\/head>/,
  );
  assert.match(page, /<header>Site<\/header>/);
});

test("a page with no post content is an error", () => {
  assert.throws(
    () =>
      postPage(TEMPLATE.replace("wp-block-post-content", "x"), {
        title: "T",
        content: "",
        date: new Date(2026, 0, 1),
        stylesheet: "s.css",
      }),
    /no post content/,
  );
});
