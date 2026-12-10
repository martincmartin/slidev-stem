const nm = "/Users/martin/Develop/slidev/stem/work2/watches/node_modules";
const engines = {
  chromium: (await import(`${nm}/playwright-chromium/index.mjs`)).chromium,
  firefox: (await import(`${nm}/playwright-firefox/index.mjs`)).firefox,
  webkit: (await import(`${nm}/playwright-webkit/index.mjs`)).webkit,
};
const out = process.argv[2];
for (const [name, engine] of Object.entries(engines)) {
  const browser = await engine.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto(`https://martincmartin.com/?t=${Date.now()}`, { waitUntil: "load" });
  const img = page.locator('img[src*="watches-animated-ff37dd5390"]').first();
  await img.scrollIntoViewIfNeeded();
  await img.evaluate((el) => el.decode());
  const box = await img.boundingBox();
  const a = await img.screenshot({ path: `${out}/${name}-a.png` });
  await page.waitForTimeout(500);
  const b = await img.screenshot({ path: `${out}/${name}-b.png` });
  const natural = await img.evaluate((el) => [el.naturalWidth, el.naturalHeight]);
  console.log(name, engine.name(), browser.version(), "box", box && [Math.round(box.width), Math.round(box.height)], "natural", natural, "changed:", !a.equals(b));
  await browser.close();
}
