// Mockups of the Greenwich clock on the Longitude From Time slide: each option
// as an SVG over a screenshot of the slide at click 2 (2 p.m. in Greenwich),
// with the old clock painted out. Ledger's values; Fraunces and IBM Plex Sans
// from the house theme's packages. Slide px throughout. Run it from the talk's
// directory: node tasks/2026-12-21-greenwich-clock/evidence/mockups.ts
// It writes mockups/<option>-zoom.png and mockups/<option>-slide.png here.
import { mkdtempSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-chromium";

const HERE = fileURLToPath(new URL(".", import.meta.url));
const OUT = join(HERE, "mockups");
const INPUT = join(HERE, "inputs", "slide-click-2.png");
const theme = createRequire(new URL("../../../../themes/house/package.json", import.meta.url));
const FRAUNCES = theme.resolve("@fontsource/fraunces/files/fraunces-latin-600-normal.woff2");
const PLEX = theme.resolve("@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-600-normal.woff2");

const C = {
  bg: "#faf7f0",
  ink: "#2a2520",
  muted: "#736a60",
  mutedWash: "#e2ded6",
  subject: "#143c6b",
  subjectWash: "#d3dce3",
};

/** A point at `radius` from the centre, at `degrees` clockwise from 12. */
function polar(cx: number, cy: number, radius: number, degrees: number): [number, number] {
  const angle = (degrees * Math.PI) / 180;
  return [cx + radius * Math.sin(angle), cy - radius * Math.cos(angle)];
}
const pts = (points: [number, number][]) => points.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(" ");

/** A hand drawn pointing at 12 about (0,0), y up negative; turned by `degrees`. */
function hand(cx: number, cy: number, degrees: number, body: string): string {
  return `<g transform="translate(${cx} ${cy}) rotate(${degrees})">${body}</g>`;
}
/** A dagger (lozenge) hand, widest at `widest` of its length. */
function dagger(length: number, width: number, tail: number, fill: string, stroke: string | null): string {
  const half = width / 2;
  const points: [number, number][] = [
    [0, tail],
    [half * 0.45, 0],
    [half, -length * 0.3],
    [0, -length],
    [-half, -length * 0.3],
    [-half * 0.45, 0],
  ];
  const line = stroke === null ? "" : ` stroke="${stroke}" stroke-width="2" stroke-linejoin="round"`;
  return `<polygon points="${pts(points)}" fill="${fill}"${line}/>`;
}
/** A spade hour hand: a shaft, then a spade head, in blued steel. */
function spade(length: number, fill: string): string {
  const shaft = length * 0.55;
  const head = length - shaft;
  // the spade: two lobes and a point
  const path = [
    `M -1.6 9`,
    `L -1.6 ${-shaft}`,
    `C -9 ${-shaft - head * 0.05} -9.5 ${-shaft - head * 0.6} 0 ${-length}`,
    `C 9.5 ${-shaft - head * 0.6} 9 ${-shaft - head * 0.05} 1.6 ${-shaft}`,
    `L 1.6 9 Z`,
  ].join(" ");
  const hole = `<circle cx="0" cy="${-shaft - head * 0.32}" r="1.6" fill="${C.bg}"/>`;
  return `<path d="${path}" fill="${fill}"/>${hole}`;
}
/** A slim poker minute hand with a counterweight. */
function poker(length: number, fill: string): string {
  const path = `M -2 0 L -1 ${-length} L 1 ${-length} L 2 0 L 2 9 L -2 9 Z`;
  return `<path d="${path}" fill="${fill}"/>`;
}

function ticks(cx: number, cy: number, from: number, to: number, every: (minute: number) => boolean, style: string): string {
  let out = "";
  for (let minute = 0; minute < 60; minute++) {
    if (!every(minute)) continue;
    const [x1, y1] = polar(cx, cy, from, minute * 6);
    const [x2, y2] = polar(cx, cy, to, minute * 6);
    out += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${style}/>`;
  }
  return out;
}
const label = (x: number, y: number) =>
  `<text x="${x}" y="${y}" font-family="Plex" font-weight="600" font-size="17" fill="${C.ink}" text-anchor="middle">Greenwich</text>`;

const ROMAN = ["XII", "I", "II", "III", "IIII", "V", "VI", "VII", "VIII", "IX", "X", "XI"];

/** A Roman chapter: radial numerals, their bases toward the centre. */
function romanRadial(cx: number, cy: number, radius: number): string {
  return ROMAN.map((numeral, hour) => {
    const [x, y] = polar(cx, cy, radius, hour * 30);
    return `<text x="${x}" y="${y}" transform="rotate(${hour * 30} ${x} ${y})" font-family="Fraunces" font-weight="600" font-size="17" fill="${C.ink}" text-anchor="middle" dominant-baseline="central" letter-spacing="-0.6">${numeral}</text>`;
  }).join("");
}
/** An Arabic chapter, upright. */
function arabicUpright(cx: number, cy: number, radius: number): string {
  return Array.from({ length: 12 }, (_, index) => {
    const hour = index === 0 ? 12 : index;
    const [x, y] = polar(cx, cy, radius, index * 30);
    return `<text x="${x}" y="${y}" font-family="Fraunces" font-weight="600" font-size="17" fill="${C.ink}" text-anchor="middle" dominant-baseline="central">${hour}</text>`;
  }).join("");
}

// 2 p.m.: the hour hand at 60°, the minute hand at 0°
const HOUR = 60;
const MINUTE = 0;

/** A: the talk's own watch, its dial only: the case, the blue chapter ring, its batons, the dagger hands. */
function optionA(): string {
  const [cx, cy] = [100, 100];
  return [
    `<circle cx="${cx}" cy="${cy}" r="80" fill="${C.mutedWash}" stroke="${C.muted}" stroke-width="3"/>`,
    `<circle cx="${cx}" cy="${cy}" r="70" fill="${C.subjectWash}" stroke="${C.muted}" stroke-width="2"/>`,
    `<circle cx="${cx}" cy="${cy}" r="56" fill="${C.bg}" stroke="${C.subject}" stroke-width="2"/>`,
    ticks(cx, cy, 63, 68, (minute) => minute % 5 !== 0, `stroke="${C.ink}" stroke-opacity="0.5" stroke-width="2"`),
    ticks(cx, cy, 58, 68, (minute) => minute % 5 === 0, `stroke="${C.subject}" stroke-width="4"`),
    label(cx, cy + 30),
    hand(cx, cy, HOUR, dagger(34, 10, 7, C.mutedWash, C.subject)),
    hand(cx, cy, MINUTE, dagger(51, 8, 8, C.mutedWash, C.subject)),
    `<circle cx="${cx}" cy="${cy}" r="4.5" fill="${C.subject}"/>`,
  ].join("");
}

/** The case, bow and pendant of a pocket watch, centred at (cx, cy), case radius `radius`. */
function pocketCase(cx: number, cy: number, radius: number): string {
  const top = cy - radius;
  const bowY = top - 19;
  return [
    // the bow: an oval loop through the pendant
    `<path d="M ${cx - 15} ${bowY} a 15 12 0 1 1 30 0 a 15 12 0 1 1 -30 0 Z M ${cx - 9.5} ${bowY} a 9.5 6.5 0 1 0 19 0 a 9.5 6.5 0 1 0 -19 0 Z" fill="${C.mutedWash}" fill-rule="evenodd" stroke="${C.muted}" stroke-width="2"/>`,
    // the pendant and its crown
    `<rect x="${cx - 6}" y="${top - 9}" width="12" height="12" fill="${C.mutedWash}" stroke="${C.muted}" stroke-width="2"/>`,
    `<rect x="${cx - 9}" y="${bowY + 7}" width="18" height="8" rx="2" fill="${C.mutedWash}" stroke="${C.muted}" stroke-width="2"/>`,
    `<circle cx="${cx}" cy="${cy}" r="${radius}" fill="${C.mutedWash}" stroke="${C.muted}" stroke-width="3"/>`,
  ].join("");
}

/** The enamel dial of B and C: a minute track, numerals, blued hands. */
function periodDial(cx: number, cy: number, radius: number, numerals: "roman" | "arabic"): string {
  const outer = radius - 4;
  const inner = radius - 11;
  return [
    `<circle cx="${cx}" cy="${cy}" r="${radius}" fill="${C.bg}" stroke="${C.muted}" stroke-width="2"/>`,
    `<circle cx="${cx}" cy="${cy}" r="${outer}" fill="none" stroke="${C.ink}" stroke-opacity="0.5" stroke-width="2"/>`,
    `<circle cx="${cx}" cy="${cy}" r="${inner}" fill="none" stroke="${C.ink}" stroke-opacity="0.5" stroke-width="2"/>`,
    ticks(cx, cy, inner, outer, (minute) => minute % 5 !== 0, `stroke="${C.ink}" stroke-opacity="0.5" stroke-width="2"`),
    ticks(cx, cy, inner, outer, (minute) => minute % 5 === 0, `stroke="${C.ink}" stroke-width="3"`),
    numerals === "roman" ? romanRadial(cx, cy, inner - 10) : arabicUpright(cx, cy, inner - 12),
    hand(cx, cy, HOUR, spade(30, C.subject)),
    hand(cx, cy, MINUTE, poker(numerals === "roman" ? inner - 21 : inner - 22, C.subject)),
    `<circle cx="${cx}" cy="${cy}" r="4.5" fill="${C.subject}"/>`,
  ].join("");
}

/** B: a pocket watch of Harrison's day: bow and pendant, an enamel dial with Roman numerals, blued spade hands. */
function optionB(): string {
  const [cx, cy] = [100, 134];
  return [pocketCase(cx, cy, 80), periodDial(cx, cy, 72, "roman"), label(cx, cy + 80 + 25)].join("");
}
/** B2: B with Arabic numerals in Fraunces, upright. */
function optionB2(): string {
  const [cx, cy] = [100, 134];
  return [pocketCase(cx, cy, 80), periodDial(cx, cy, 72, "arabic"), label(cx, cy + 80 + 25)].join("");
}
/** C: a ship's chronometer: B's dial in a bezel, in a square box. */
function optionC(): string {
  const [cx, cy] = [100, 108];
  const half = 86;
  const screw = (x: number, y: number) =>
    `<circle cx="${x}" cy="${y}" r="4" fill="${C.mutedWash}" stroke="${C.muted}" stroke-width="2"/><line x1="${x - 2.8}" y1="${y - 2.8}" x2="${x + 2.8}" y2="${y + 2.8}" stroke="${C.muted}" stroke-width="2"/>`;
  const inset = 13;
  return [
    `<rect x="${cx - half}" y="${cy - half}" width="${half * 2}" height="${half * 2}" rx="6" fill="${C.mutedWash}" stroke="${C.muted}" stroke-width="3"/>`,
    screw(cx - half + inset, cy - half + inset),
    screw(cx + half - inset, cy - half + inset),
    screw(cx - half + inset, cy + half - inset),
    screw(cx + half - inset, cy + half - inset),
    `<circle cx="${cx}" cy="${cy}" r="79" fill="${C.mutedWash}" stroke="${C.muted}" stroke-width="3"/>`,
    periodDial(cx, cy, 72, "roman"),
    label(cx, cy + half + 25),
  ].join("");
}
/** D: the least change: today's size and ticks, a case band in the watch's case colours, dagger hands. */
function optionD(): string {
  const [cx, cy] = [94, 94];
  const marks = ticks(cx, cy, 49, 56, (minute) => minute % 5 === 0, `stroke="${C.subject}" stroke-width="3"`);
  return [
    `<circle cx="${cx}" cy="${cy}" r="70" fill="${C.mutedWash}" stroke="${C.muted}" stroke-width="3"/>`,
    `<circle cx="${cx}" cy="${cy}" r="61" fill="${C.bg}" stroke="${C.muted}" stroke-width="2"/>`,
    marks,
    label(cx, cy + 20),
    hand(cx, cy, HOUR, dagger(30, 10, 5, C.subject, null)),
    hand(cx, cy, MINUTE, dagger(45, 8, 5, C.subject, null)),
    `<circle cx="${cx}" cy="${cy}" r="4.5" fill="${C.subject}"/>`,
  ].join("");
}

/** E: A's dial (the talk's watch) in B's pocket-watch case. */
function optionE(): string {
  const [cx, cy] = [100, 124];
  return [
    pocketCase(cx, cy, 80),
    `<circle cx="${cx}" cy="${cy}" r="72" fill="${C.subjectWash}" stroke="${C.muted}" stroke-width="2"/>`,
    `<circle cx="${cx}" cy="${cy}" r="57" fill="${C.bg}" stroke="${C.subject}" stroke-width="2"/>`,
    ticks(cx, cy, 64, 70, (minute) => minute % 5 !== 0, `stroke="${C.ink}" stroke-opacity="0.5" stroke-width="2"`),
    ticks(cx, cy, 59, 70, (minute) => minute % 5 === 0, `stroke="${C.subject}" stroke-width="4"`),
    label(cx, cy + 30),
    hand(cx, cy, HOUR, dagger(34, 10, 7, C.mutedWash, C.subject)),
    hand(cx, cy, MINUTE, dagger(52, 8, 8, C.mutedWash, C.subject)),
    `<circle cx="${cx}" cy="${cy}" r="4.5" fill="${C.subject}"/>`,
  ].join("");
}

/** B3: B2 with a lighter dial: one track circle and the five-minute marks, no minute ticks. */
function optionB3(): string {
  const [cx, cy] = [100, 134];
  const radius = 72;
  const outer = radius - 5;
  return [
    pocketCase(cx, cy, 80),
    `<circle cx="${cx}" cy="${cy}" r="${radius}" fill="${C.bg}" stroke="${C.muted}" stroke-width="2"/>`,
    `<circle cx="${cx}" cy="${cy}" r="${outer}" fill="none" stroke="${C.ink}" stroke-opacity="0.5" stroke-width="2"/>`,
    ticks(cx, cy, outer - 7, outer, (minute) => minute % 5 === 0, `stroke="${C.ink}" stroke-width="3"`),
    arabicUpright(cx, cy, outer - 20),
    hand(cx, cy, HOUR, spade(31, C.subject)),
    hand(cx, cy, MINUTE, poker(outer - 30, C.subject)),
    `<circle cx="${cx}" cy="${cy}" r="4.5" fill="${C.subject}"/>`,
    label(cx, cy + 80 + 25),
  ].join("");
}

const OPTIONS: Record<string, string> = {
  b3: optionB3(),
  e: optionE(),
  a: optionA(),
  b: optionB(),
  b2: optionB2(),
  c: optionC(),
  d: optionD(),
};

const page = (svg: string) => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: Fraunces; font-weight: 600; src: url("file://${FRAUNCES}") format("woff2"); }
@font-face { font-family: Plex; font-weight: 600; src: url("file://${PLEX}") format("woff2"); }
html, body { margin: 0; background: ${C.bg}; }
.slide { position: relative; width: 980px; height: 552px; overflow: hidden; }
.slide img { position: absolute; inset: 0; width: 980px; height: 552px; }
.slide svg { position: absolute; inset: 0; }
</style></head><body><div class="slide">
<img src="file://${INPUT}">
<svg width="980" height="552" viewBox="0 0 980 552">
<rect x="0" y="0" width="182" height="178" fill="${C.bg}"/>
${svg}
</svg></div></body></html>`;

const pages = mkdtempSync(join(tmpdir(), "clock-mockups-"));
const browser = await chromium.launch();
try {
  const tab = await browser.newPage({ viewport: { width: 980, height: 552 }, deviceScaleFactor: 2 });
  // today's clock, for comparison: the slide as it was
  const all: [string, string][] = [["now", ""], ...Object.entries(OPTIONS)];
  for (const [name, svg] of all) {
    const file = join(pages, `${name}.html`);
    const html = page(svg);
    writeFileSync(file, name === "now" ? html.replace(/<rect x="0"[^>]*\/>/, "") : html);
    await tab.goto(`file://${file}`);
    await tab.evaluate(() => document.fonts.ready);
    await tab.screenshot({ path: join(OUT, `${name}-slide.png`) });
    await tab.screenshot({ path: join(OUT, `${name}-zoom.png`), clip: { x: 0, y: 0, width: 250, height: 250 } });
  }
} finally {
  await browser.close();
}
