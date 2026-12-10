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
for (const name of (process.env.FILES ?? "cost.png,cost-still.svg,cost.svg").split(",")) {
  const server = await chromium.launchServer({ headless: process.env.HEADFUL ? false : true, args: process.env.GPU ? ["--use-angle=metal","--enable-gpu","--ignore-gpu-blocklist"] : [] });
  const browser = await chromium.connect(server.wsEndpoint());
  const page = await browser.newPage({ viewport: { width: 700, height: 500 }, deviceScaleFactor: 2 });
  await page.goto(`file://${process.cwd()}/page-${name}.html`); await page.waitForTimeout(2000);
  const pid = server.process().pid; const before = usage(pid);
  await page.waitForTimeout(10000);
  const after = usage(pid);
  console.log(`${name.padEnd(15)} CPU ${((after.cpu - before.cpu) / 10 * 100).toFixed(1)}% of a core; memory ${(after.rss / 1024).toFixed(0)} MB`);
  await browser.close(); await server.close();
}
