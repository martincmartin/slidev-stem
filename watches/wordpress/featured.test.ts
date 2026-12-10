import assert from "node:assert/strict";
import { test } from "node:test";
import { makeArt } from "../watch/art.ts";
import { deckSlides } from "../watch/deck.ts";
import {
  checkSafe,
  coverPicture,
  figurePicture,
  paletteOf,
  safeSvg,
  talkPalette,
} from "./featured.ts";
import { postSettings } from "../addons/article/talk.ts";
import { TALK } from "../watch/deck.ts";

/** Bytes: the file that replaces the 322 KB PNG still must stay smaller. */
const BUDGET = 300_000;

test("the palette needs every ink's role, as #RRGGBB", async () => {
  // the SVG's paper is the post's: both from the palette the talk loads
  const [palette, settings] = await Promise.all([
    talkPalette(),
    postSettings(TALK),
  ]);
  assert.equal(palette.paper, settings.colours.paper.toUpperCase());
  const roles = {
    subject: "#143C6B",
    "subject-wash": "#D3DCE3",
    muted: "#736A60",
    "muted-wash": "#E2DED6",
    ink: "#2A2520",
    second: "#B5601E",
    "second-wash": "#ECD8C4",
    "water-wash": "#7087A0",
    jewel: "#5D1429",
    "jewel-wash": "#D5BBBE",
    background: "#FAF7F0",
  };
  assert.deepEqual(paletteOf(roles), palette);
  const lacking: Record<string, string> = { ...roles };
  delete lacking["jewel"];
  assert.throws(() => paletteOf(lacking), /the palette has no jewel/);
  assert.throws(
    () => paletteOf({ ...roles, ink: "var(--palette-ground)" }),
    /var\(--palette-ground\) is not a #rrggbb colour/,
  );
});

test("an SVG with a script, a handler or a link is refused", () => {
  const svg = (inside: string): string =>
    `<svg xmlns="http://www.w3.org/2000/svg">${inside}</svg>`;
  checkSafe(svg('<path d="M0 0l1 1"/>'));
  for (const unsafe of [
    "<script>alert(1)</script>",
    '<rect onload="alert(1)"/>',
    "<foreignObject><p/></foreignObject>",
    '<a href="https://example.com"><rect/></a>',
    "<style>rect{fill:url(https://example.com/x.svg)}</style>",
    // a link with no href=: SMIL sets it
    '<a><set attributeName="href" to="javascript:alert(1)"/><rect/></a>',
    '<g><animate attributeName="href" values="javascript:alert(1)"/></g>',
    '<image width="1" height="1"/>',
    "<!-- a comment -->",
    '<?xml-stylesheet type="text/css" href="x.css"?>',
    '<g transform="rotate(0)" style="fill:red"/>',
    '<g><animate attributeName="fill" values="red;blue"/></g>',
  ]) {
    assert.throws(
      () => {
        checkSafe(svg(unsafe));
      },
      /the SVG holds/,
      unsafe,
    );
  }
});

test("a figure that is tilted cannot be an SVG", async () => {
  const watch = makeArt(null).art;
  const palette = await talkPalette();
  const tilted = (await deckSlides()).find(
    (slide) => slide.frontmatter["artTilt"] !== undefined,
  );
  assert.ok(tilted, "a slide with artTilt");
  assert.deepEqual(figurePicture(watch, tilted.frontmatter, 0, palette), {
    reason: "it is not face-on",
  });
});

test("the cover's SVG animates by keyframes, is safe and small", async () => {
  // safeSvg checks it (checkSafe)
  const svg = safeSvg((await coverPicture()).picture);
  assert.ok(
    Buffer.byteLength(svg) < BUDGET,
    `${String(Buffer.byteLength(svg))} bytes`,
  );
  // the train turns on each loop; the balance swings; the hairspring morphs
  assert.match(svg, /<animateTransform[^>]* accumulate="sum"/);
  assert.match(svg, /<animate attributeName="d"/);
});
