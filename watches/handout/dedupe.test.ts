// One copy of each repeated stream, after a join of PDFs that each hold the
// same image.

import assert from "node:assert/strict";
import { test } from "node:test";
import { crc32, deflateSync } from "node:zlib";
import { PDFDocument, PDFName, PDFStream } from "pdf-lib";
import { dedupeStreams } from "./dedupe.ts";

/** A PNG of one pixel of `grey`, with an alpha channel, so that pdf-lib
 *  embeds it as an image with a mask: a stream that refers to a stream. */
function png(grey: number): Uint8Array {
  const chunk = (type: string, data: Uint8Array): Buffer => {
    const body = Buffer.concat([Buffer.from(type, "ascii"), data]);
    const length = Buffer.alloc(4);
    length.writeUInt32BE(data.length);
    const crc = Buffer.alloc(4);
    crc.writeUInt32BE(crc32(body));
    return Buffer.concat([length, body, crc]);
  };
  const header = Buffer.alloc(13);
  header.writeUInt32BE(1, 0); // width
  header.writeUInt32BE(1, 4); // height
  header.set([8, 4, 0, 0, 0], 8); // 8 bits, grey with alpha
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk("IHDR", header),
    chunk("IDAT", deflateSync(Buffer.from([0, grey, 128]))),
    chunk("IEND", new Uint8Array()),
  ]);
}

/** A one-page PDF that draws the PNG of `grey`. */
async function page(grey: number): Promise<Uint8Array> {
  const pdf = await PDFDocument.create();
  const image = await pdf.embedPng(png(grey));
  pdf.addPage([10, 10]).drawImage(image, { x: 0, y: 0, width: 10, height: 10 });
  return pdf.save();
}

/** The PDF of the pages of `sources`, joined as pdf.ts joins them. */
async function joined(sources: readonly Uint8Array[]): Promise<PDFDocument> {
  const pdf = await PDFDocument.create();
  for (const bytes of sources) {
    const source = await PDFDocument.load(bytes);
    for (const copied of await pdf.copyPages(source, source.getPageIndices())) {
      pdf.addPage(copied);
    }
  }
  return pdf;
}

/** The image streams of `pdf`, masks too. */
function images(pdf: PDFDocument): number {
  return pdf.context
    .enumerateIndirectObjects()
    .filter(
      ([, object]) =>
        object instanceof PDFStream &&
        object.dict.get(PDFName.of("Subtype")) === PDFName.of("Image"),
    ).length;
}

test("a repeated image and its mask are kept once, and each page still draws it", async () => {
  const pdf = await joined([await page(50), await page(50), await page(200)]);
  assert.equal(images(pdf), 6); // an image and its mask on each page
  assert.ok(dedupeStreams(pdf) >= 2);
  // the grey of 200 differs, but its mask (the same alpha) is shared
  assert.equal(images(pdf), 3);
  const saved = await PDFDocument.load(await pdf.save());
  assert.equal(saved.getPageCount(), 3);
  assert.equal(images(saved), 3);
  const [first, second, third] = saved.getPages().map((each) => {
    const resources = each.node.Resources();
    const xObjects = resources?.lookup(PDFName.of("XObject"));
    return String(xObjects);
  });
  assert.equal(first, second);
  assert.notEqual(first, third);
});

test("a PDF with no repeated stream is left as it is", async () => {
  const pdf = await joined([await page(50)]);
  assert.equal(dedupeStreams(pdf), 0);
  assert.equal(images(pdf), 2);
});
