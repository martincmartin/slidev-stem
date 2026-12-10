import { readFile } from "node:fs/promises";
import { PDFDocument, PDFName, PDFArray, PDFDict } from "/Users/martin/Develop/slidev/stem/work2/watches/node_modules/pdf-lib/cjs/index.js";
const source = await PDFDocument.load(await readFile(process.argv[2]!));
const joined = await PDFDocument.create();
for (const p of await joined.copyPages(source, source.getPageIndices())) joined.addPage(p);
const again = await PDFDocument.load(await joined.save());
const annots = again.getPage(0).node.lookup(PDFName.of("Annots"), PDFArray);
for (let i = 0; i < annots.size(); i++) { const a = annots.lookup(i, PDFDict); console.log(String(a.lookup(PDFName.of("A"), PDFDict)?.get(PDFName.of("URI")))); }
