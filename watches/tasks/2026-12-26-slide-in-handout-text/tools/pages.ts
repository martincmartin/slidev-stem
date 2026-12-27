// Counts the handout's pages, the pages on which the watch or a map changes (from the frontmatter),
// and which of those have an article `[figure: …]` description at one of their clicks.
// From watches/: node tasks/2026-12-26-slide-in-handout-text/tools/pages.ts
import { readFileSync } from "node:fs";
import { createJiti } from "jiti";
import type * as HandoutTool from "slidev-addon-handout/src/text.ts";
import { deckSlides, shownSlides } from "../../../watch/deck.ts";
const tool = await createJiti(import.meta.url).import<typeof HandoutTool>("slidev-addon-handout/src/text.ts");
const seen = JSON.parse(readFileSync(new URL("../evidence/words.json", import.meta.url), "utf8")) as { clicks: { words: string[]; pictures: string[] }[] }[];
const shown = shownSlides(await deckSlides());
const inputs = shown.map((slide, index) => ({ no: index + 1, title: slide.title, frontmatter: { ...slide.frontmatter, handoutText: tool.handoutCommentText(slide.content) ?? "" }, note: slide.note }));
const total = { pages: 0, drawn: 0, described: 0, words: 0, pictureWords: 0 };
const count = (texts: readonly string[]) => texts.join(" ").split(/\s+/).filter(Boolean).length;
for (const slide of tool.handoutSlides(inputs, null)) {
  const states = seen[slide.no - 1]?.clicks ?? [];
  const pages = tool.pageClicks(slide, states.length - 1);
  const { frontmatter = {}, content = "" } = shown[slide.no - 1] ?? {};
  const drawn = new Set<number>();
  for (const [key, value] of Object.entries(frontmatter)) {
    if (!/^(art(?!icle)|globe)/.test(key)) continue;
    if (!key.endsWith("Clicks")) drawn.add(0);
    if (value && typeof value === "object" && !Array.isArray(value)) for (const click of Object.keys(value)) if (/^\d+$/.test(click)) drawn.add(Number(click));
  }
  const described = new Set<number>(); let at = 0;
  for (const match of (/<!-- article([\s\S]*?)-->/.exec(content)?.[1] ?? "").matchAll(/\[click(?::(\d+))?\]|\[figure\s*(\d+)?[^:\]]*:[^\]]*\]/g)) {
    if (match[0].startsWith("[click")) at += Number(match[1] ?? 1); else described.add(Number(match[2] ?? at));
  }
  let before = -1; const changes: number[] = [], have: number[] = [];
  let last: { words: string[]; pictures: string[] } = { words: [], pictures: [] };
  for (const page of pages) {
    if ([...drawn].some((click) => click > before && click <= page)) { changes.push(page); if (described.has(page)) have.push(page); }
    const state = states[page] ?? last;
    total.words += count(state.words.filter((text) => !last.words.includes(text))); total.pictureWords += count(state.pictures.filter((text) => !last.pictures.includes(text)));
    before = page; last = state;
  }
  total.pages += pages.length; total.drawn += changes.length; total.described += have.length;
  if (changes.length) console.log(`${slide.title}: pages ${pages.join(",")}; drawing changes at ${changes.join(",")}; described at ${have.join(",") || "none"}`);
  else if (pages.length && !states.some((state) => state.pictures.length)) console.log(`  (no watch, map or photo: ${slide.title}, ${String(pages.length)} pages)`);
}
console.log(total);
