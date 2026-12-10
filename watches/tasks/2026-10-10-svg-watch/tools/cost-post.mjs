import { execFileSync } from "node:child_process";
const { chromium } = await import("/Users/martin/Develop/slidev/stem/work2/watches/node_modules/playwright-chromium/index.mjs");
const seconds = (t) => { const p = t.trim().split(/[:.]/).map(Number); return p.length === 3 ? p[0]*60 + p[1] + p[2]/100 : p[0]*3600 + p[1]*60 + p[2] + (p[3] ?? 0)/100; };
const usage = (root) => {
  const rows = execFileSync("ps", ["-axo", "pid=,ppid=,time=,rss="], { encoding: "utf8" }).trim().split("\n").map((l) => l.trim().split(/\s+/));
  const kids = new Set([String(root)]); let grew = true;
  while (grew) { grew = false; for (const [pid, ppid] of rows) if (kids.has(ppid) && !kids.has(pid)) { kids.add(pid); grew = true; } }
  let cpu = 0, rss = 0; for (const [pid, , time, kb] of rows) if (kids.has(pid)) { cpu += seconds(time); rss += Number(kb); }
  return { cpu, rss };
};
const gpu = process.env.GPU ? ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist"] : [];
const server = await chromium.launchServer({ args: gpu });
const browser = await chromium.connect(server.wsEndpoint());
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
const pid = server.process().pid;
const measure = async (label) => { await page.waitForTimeout(3000); const a = usage(pid); await page.waitForTimeout(10000); const b = usage(pid); console.log(`${label.padEnd(34)} CPU ${((b.cpu - a.cpu) / 10 * 100).toFixed(1)}% of a core; memory ${(b.rss / 1024).toFixed(0)} MB`); };
await page.goto(process.env.URL, { waitUntil: "load" }); await page.waitForTimeout(10000);
await measure("top (the first figure, running)");
const height = await page.evaluate(() => document.body.scrollHeight);
for (const share of [0.25, 0.5, 0.75]) { await page.evaluate((y) => window.scrollTo(0, y), Math.round(height * share)); await measure(`${share * 100}% down the post`); }
await browser.close(); await server.close();
