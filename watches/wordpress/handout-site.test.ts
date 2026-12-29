// The handout on the web: its address, what its pages tell others, and the files
// of earlier copies that stay.

import assert from "node:assert/strict";
import { test } from "node:test";
import {
  parseAddress,
  reporting,
  stillNeeded,
  unlisted,
} from "./handout-site.ts";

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

test("each page reports its slides, from the end of its head", () => {
  assert.match(
    reporting('<head><meta charset="utf-8"></head><body></body>'),
    /^<head><meta charset="utf-8"><script>\(function reportSlides\([^]*\)\("slide\.txt"\);<\/script><\/head><body>/,
  );
  assert.throws(() => reporting("<p>A page</p>"), /no <\/head>/);
});

test("the files of each copy that the address had in the last day stay", () => {
  const now = 1_800_000_000;
  const asset = (path: string, hoursAgo: number) => ({
    path,
    copiedAt: now - hoursAgo * 60 * 60,
  });
  const old = asset("old.js", 72);
  // the address had this copy until the next one, 2 hours ago
  const dayAgo = asset("day-ago.js", 30);
  const last = asset("last.js", 2);
  assert.deepEqual(stillNeeded([last, old, dayAgo], now), [last, dayAgo]);
  assert.deepEqual(stillNeeded([old, dayAgo], now), [dayAgo]);
  assert.deepEqual(stillNeeded([last], now), [last]);
  assert.deepEqual(stillNeeded([], now), []);
});
