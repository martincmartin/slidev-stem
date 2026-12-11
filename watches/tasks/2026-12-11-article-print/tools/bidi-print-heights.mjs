// Print a page to PDF in the real Firefox, through WebDriver BiDi.
// usage: node bidi-print.mjs <url> <out.pdf> [width] [height] [waitMs]
import { spawn } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
const [url, out, width = "1440", height = "900", waitMs = "8000"] = process.argv.slice(2);
const profile = mkdtempSync(join(process.env.TMPDIR ?? tmpdir(), "ffprof-"));
writeFileSync(join(profile, "user.js"), 'user_pref("browser.shell.checkDefaultBrowser", false);\n');
const port = 9333;
const ff = spawn("/Applications/Firefox.app/Contents/MacOS/firefox",
  ["--headless", "--profile", profile, "--no-remote", `--remote-debugging-port=${port}`,
   `--width=${width}`, `--height=${height}`, "about:blank"], { stdio: ["ignore", "pipe", "pipe"] });
await new Promise((res) => { const on = (d) => { if (/listening/i.test(String(d))) res(); }; ff.stderr.on("data", on); ff.stdout.on("data", on); });
const ws = new WebSocket(`ws://127.0.0.1:${port}/session`);
await new Promise((res) => ws.addEventListener("open", res));
let id = 0; const waiting = new Map();
ws.addEventListener("message", (event) => {
  const msg = JSON.parse(event.data);
  if (msg.id && waiting.has(msg.id)) { waiting.get(msg.id)(msg); waiting.delete(msg.id); }
});
const send = (method, params) => new Promise((res, rej) => {
  const n = ++id; waiting.set(n, (m) => m.type === "error" ? rej(new Error(JSON.stringify(m))) : res(m.result));
  ws.send(JSON.stringify({ id: n, method, params }));
});
try {
  await send("session.new", { capabilities: {} });
  const tree = await send("browsingContext.getTree", {});
  const context = tree.contexts[0].context;
  await send("browsingContext.setViewport", { context, viewport: { width: Number(width), height: Number(height) } });
  await send("browsingContext.navigate", { context, url, wait: "complete" });
  await new Promise((r) => setTimeout(r, Number(waitMs)));
  const info = await send("script.evaluate", { target: { context }, awaitPromise: false,
    expression: process.env.EXPR ?? `JSON.stringify({w: innerWidth, fs: getComputedStyle(document.body).fontSize})` });
  console.log(info.result.value);
  const heights = (process.env.HEIGHTS ?? "27.94").split(",");
  for (const height of heights) {
    const pdf = await send("browsingContext.print", { context, background: true, shrinkToFit: process.env.SHRINK !== "0", page: { width: 21.59, height: Number(height) } });
    const file = heights.length > 1 ? out.replace(/\.pdf$/, `-${height}.pdf`) : out;
    writeFileSync(file, Buffer.from(pdf.data, "base64"));
    console.log("wrote", file);
  }
} finally { ws.close(); ff.kill(); }
