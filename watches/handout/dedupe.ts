// Keep one copy of each stream that a PDF holds more than once. Chromium prints
// each page of the handout as a PDF of its own, so the joined PDF has a copy of
// a photo for each click of its slide, and of each colour profile and font
// program that the pages share (../docs/handout.md, "Make a handout"). Two
// streams with the same dictionary and the same bytes are the same data: each
// reference to one of them can point to the other. A stream that refers to
// another (an image to its mask) is compared after the streams that it refers
// to, so the copies of both go. pdf-lib keeps one `PDFRef` for each object
// number (`PDFRef.of`), so a map can be keyed by the reference.

import { createHash } from "node:crypto";
import { PDFArray, PDFDict, PDFRef, PDFStream } from "pdf-lib";
import type { PDFDocument, PDFObject } from "pdf-lib";

/** `object` with each reference in `replaced` changed to its new target,
 *  in place, also in the dictionaries and arrays that it holds. */
function rewrite(
  object: PDFObject,
  replaced: ReadonlyMap<PDFRef, PDFRef>,
): void {
  const target = (value: PDFObject): PDFObject | undefined =>
    value instanceof PDFRef ? replaced.get(value) : undefined;
  const dict = object instanceof PDFStream ? object.dict : object;
  if (dict instanceof PDFDict) {
    for (const [key, value] of dict.entries()) {
      const to = target(value);
      if (to === undefined) rewrite(value, replaced);
      else dict.set(key, to);
    }
  } else if (dict instanceof PDFArray) {
    for (let index = 0; index < dict.size(); index++) {
      const value = dict.get(index);
      const to = target(value);
      if (to === undefined) rewrite(value, replaced);
      else dict.set(index, to);
    }
  }
}

/** One round: the references of the streams that repeat one before them,
 *  each with the first's. */
function repeats(pdf: PDFDocument): Map<PDFRef, PDFRef> {
  const first = new Map<string, PDFRef>();
  const replaced = new Map<PDFRef, PDFRef>();
  for (const [ref, object] of pdf.context.enumerateIndirectObjects()) {
    if (!(object instanceof PDFStream)) continue;
    const key = createHash("sha256")
      .update(object.dict.toString())
      .update(object.getContents())
      .digest("hex");
    const kept = first.get(key);
    if (kept === undefined) first.set(key, ref);
    else replaced.set(ref, kept);
  }
  return replaced;
}

/** Point each reference to a repeated stream at its first copy, and delete
 *  the other copies. Returns the number of streams deleted. */
export function dedupeStreams(pdf: PDFDocument): number {
  let deleted = 0;
  for (;;) {
    const replaced = repeats(pdf);
    if (replaced.size === 0) return deleted;
    for (const [, object] of pdf.context.enumerateIndirectObjects()) {
      rewrite(object, replaced);
    }
    // the trailer refers only to the catalog and the document's info, which
    // are not streams
    for (const ref of replaced.keys()) pdf.context.delete(ref);
    deleted += replaced.size;
  }
}
