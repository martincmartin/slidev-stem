const R = "/Users/martin/Develop/slidev/stem/work2/watches";
const { writeFileSync } = await import("node:fs");
const { makeArt } = await import(`${R}/watch/art.ts`);
const { figurePicture, coverFrontmatter, referencePalette } = await import(`${R}/wordpress/featured.ts`);
const { sceneSvg, SVG_SETTINGS } = await import(`${R}/webgl/svg.ts`);
const picture = figurePicture(makeArt(null).art, await coverFrontmatter(), 0, await referencePalette());
for (const [name, settings] of [["thin-0.05", {}], ["thin-0.25", { thin: 0.25 }], ["thin-0.5", { thin: 0.5 }], ["thin-0.5-digits-1", { thin: 0.5, digits: 1 }]]) {
  const svg = sceneSvg(picture, { ...SVG_SETTINGS, ...settings });
  writeFileSync(`v-${name}.svg`, svg);
  writeFileSync(`page-v-${name}.svg.html`, `<!DOCTYPE html><body style="margin:0"><img src="v-${name}.svg" style="width:645px;aspect-ratio:3/2;object-fit:cover">`);
  console.log(name, svg.length, "bytes");
}
