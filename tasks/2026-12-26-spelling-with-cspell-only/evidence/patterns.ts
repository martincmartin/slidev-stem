import { readFileSync } from "node:fs";
const text = readFileSync("../inputs/cspell.json", "utf8").replace(/^\s*\/\/.*$/gm, "");
export const PATTERNS = (JSON.parse(text).ignoreRegExpList as string[]).map((p) => { const m = /^\/(.*)\/([a-z]*)$/s.exec(p)!; return new RegExp(m[1]!, m[2]!); });
