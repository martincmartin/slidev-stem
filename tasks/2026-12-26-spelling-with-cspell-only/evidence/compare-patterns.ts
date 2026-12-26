// Run it in this directory: node compare-patterns.ts > compare-patterns.out.txt
// Do cspell ignore patterns leave the same words as spellcheck.ts's
// visibleText, on every version of the deck in git?
import { execFileSync } from "node:child_process";
import { visibleText } from "../inputs/spellcheck.ts";
import { slidevParserFor } from "../inputs/slidev-parser.ts";
import { PATTERNS } from "./patterns.ts";
const git = (args: string[]) => execFileSync("git", ["-C", "../../..", ...args], { maxBuffer: 1 << 30 }).toString();
const parser: any = await slidevParserFor("../../../watches/package.json");
const raw = git(["log", "HEAD", "--format=@%h %ad", "--date=short", "--raw", "--no-abbrev", "--no-renames", "--", "watches/*.md", "watches/pages/*.md"]);
const blobs = new Map<string, string>(); let commit = "";
for (const line of raw.split("\n")) {
  if (line.startsWith("@")) { commit = line.slice(1); continue; }
  const m = /^:\S+ \S+ \S+ (\S+) [AM]\t(watches\/(?:[^/]+|pages\/[^/]+)\.md)$/.exec(line);
  if (m && !/AGENTS|CLAUDE|README/.test(m[2]!)) blobs.set(m[1]!, `${commit} ${m[2]}`);
}
const words = (t: string) => { const out = new Map<string, number>(); for (const m of t.matchAll(/[\p{L}\p{N}_'’]+/gu)) out.set(`${m.index}\t${m[0]}`, m.index); return out; };
const missed = new Map<string, string>(), extra = new Map<string, string>(); let same = 0, n = 0, shownCount = 0, ms = 0;
for (const [blob, where] of blobs) {
  if (process.argv[2] === "latest" && n > 0) break; n++;
  const source = git(["cat-file", "blob", blob]);
  const old = words(visibleText(source, parser.parseSync(source, "slides.md").slides));
  const units = source.split(""); const t0 = performance.now();
  for (const p of PATTERNS) for (const m of source.matchAll(p)) for (let i = m.index; i < m.index + m[0].length; i++) if (units[i] !== "\n") units[i] = " ";
  ms += performance.now() - t0; const now = words(units.join("")); shownCount += old.size;
  const line = (i: number) => source.slice(0, i).split("\n").length; let diff = false;
  const lineText = (i: number) => source.split("\n")[line(i) - 1]!.trim().slice(0, 90);
  for (const [k, i] of old) if (!now.has(k)) { diff = true; const w = k.split("\t")[1]!; if (!missed.has(w)) missed.set(w, `${where}:${line(i)} ${lineText(i)}`); }
  for (const [k, i] of now) if (!old.has(k)) { diff = true; const w = k.split("\t")[1]!; if (!extra.has(w)) extra.set(w, `${where}:${line(i)} ${lineText(i)}`); }
  if (!diff) same++;
}
console.log(`${n} versions, ${same} the same, ${shownCount} shown words in all; ${missed.size} distinct words that only the script checks, ${extra.size} that only the patterns check; ${Math.round(ms)} ms in patterns`);
for (const [name, m] of [["ONLY SCRIPT", missed], ["ONLY PATTERNS", extra]] as const) { console.log(`-- ${name}`); for (const [w, x] of [...m].slice(0, 45)) console.log(`${w}  <- ${x}`); }
