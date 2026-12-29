// The handout on the web: its address, and what its pages tell others.

import assert from "node:assert/strict";
import { test } from "node:test";
import { parseAddress, unlisted } from "./handout-site.ts";

test("the address is one directory in /decks/, with an end that is hard to guess", () => {
  assert.equal(
    parseAddress("/decks/a-talk-0a1b2c3d4e5f/\n"),
    "/decks/a-talk-0a1b2c3d4e5f/",
  );
  for (const wrong of [
    "",
    "/decks/watches/",
    "/decks/a-talk-0a1b2c3d4e5f",
    "/decks/../a-talk-0a1b2c3d4e5f/",
    "/decks/a'b-0a1b2c3d4e5f/",
    "https://example.org/decks/a-talk-0a1b2c3d4e5f/",
  ]) {
    assert.throws(() => parseAddress(wrong), /not \/decks\/NAME\//);
  }
});

test("each page asks search engines not to list it", () => {
  assert.match(
    unlisted("<html><head><title>A talk</title></head></html>"),
    /<head><meta name="robots" content="noindex, .*<title>A talk/,
  );
  assert.throws(() => unlisted("<p>A page</p>"), /no <head>/);
});
