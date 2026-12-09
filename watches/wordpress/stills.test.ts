// A still's size, from its PNG header.
import assert from "node:assert/strict";
import { test } from "node:test";
import { pngSize } from "./stills.ts";

test("a PNG's size is in its header", () => {
  // the signature, then the IHDR chunk's length and type, then 980 × 552
  const png = Uint8Array.from([
    0x89,
    0x50,
    0x4e,
    0x47,
    0x0d,
    0x0a,
    0x1a,
    0x0a,
    0,
    0,
    0,
    13,
    ...new TextEncoder().encode("IHDR"),
    0,
    0,
    0x03,
    0xd4,
    0,
    0,
    0x02,
    0x28,
  ]);
  assert.deepEqual(pngSize(png, "a.png"), { width: 980, height: 552 });
  assert.throws(
    () => pngSize(png.subarray(0, 20), "b.png"),
    /b\.png is not a PNG/,
  );
  assert.throws(
    () => pngSize(new Uint8Array(24), "c.png"),
    /c\.png is not a PNG/,
  );
});
