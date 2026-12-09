// The pages that forward the deck's site to the posts.
import assert from "node:assert/strict";
import { test } from "node:test";
import { parse } from "parse5";
import type { ParserError } from "parse5";
import { forwardPage } from "./pages.ts";

test("a forwarding page is valid HTML, and names the post as the original", () => {
  const page = forwardPage("https://example.org/a?b=1&c=2");
  const errors: ParserError[] = [];
  parse(page, {
    onParseError: (error) => {
      errors.push(error);
    },
  });
  assert.deepEqual(errors, []);
  assert.match(page, /content="0; url=https:\/\/example\.org\/a\?b=1&amp;c=2"/);
  assert.match(
    page,
    /<link rel="canonical" href="https:\/\/example\.org\/a\?b=1&amp;c=2">/,
  );
  assert.doesNotMatch(page, /noindex/);
});

test("a forwarding page needs an absolute http(s) URL", () => {
  assert.throws(() => forwardPage("../2/"), /not an absolute http\(s\) URL/);
  assert.throws(() => forwardPage("javascript:alert(1)"), /not an absolute/);
});
