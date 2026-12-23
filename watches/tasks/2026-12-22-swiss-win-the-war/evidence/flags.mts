import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
const require = createRequire(process.cwd() + "/package.json");
const { chromium } = require("playwright-chromium");
const out = process.argv[2];
const paper = "#faf7f0", ink = "#2a2520", muted = "#736a60";
type Colours = { red: string; blue: string; white: string; us: string; swiss: string };
const ledger: Colours = { red: "#b5601e", blue: "#1f5fa8", white: paper, us: "#1f5fa8", swiss: "#b5601e" };
const real: Colours = { red: "#c8202f", blue: "#2b3a6e", white: "#ffffff", us: "#2b3a6e", swiss: "#d52b1e" };
const star = (x: number, y: number, r: number, fill: string) => {
  const points = Array.from({ length: 10 }, (_, index) => {
    const radius = index % 2 ? r * 0.4 : r, angle = -Math.PI / 2 + (index * Math.PI) / 5;
    return `${(x + radius * Math.cos(angle)).toFixed(2)},${(y + radius * Math.sin(angle)).toFixed(2)}`;
  });
  return `<polygon points="${points.join(" ")}" fill="${fill}"/>`;
};
const TOP = "M28,66 L33,10 Q33.5,4 39,4 H61 Q66.5,4 67,10 L72,66 Z", LOW = "M28,144 L33,198 Q34,206 42,206 H58 Q66,206 67,198 L72,144 Z";
let next = 0;
const body = (strap: string, colour: string) => `${strap}<rect x="92" y="97" width="12" height="16" rx="3" fill="${colour}"/><circle cx="50" cy="105" r="46" fill="${colour}"/>`;
const solid = (colour: string) => `<path d="${TOP}" fill="${colour}"/><path d="${LOW}" fill="${colour}"/>`;
const hands = (colour: string, halo?: string) => `${halo ? `<path d="M50,105 L33,95 M50,105 L70,84" stroke="${halo}" stroke-width="9" stroke-linecap="round" fill="none"/>` : ""}<path d="M50,105 L33,95 M50,105 L70,84" stroke="${colour}" stroke-width="4" stroke-linecap="round" fill="none"/>`;
const cross = (fill: string, r = 1) => `<path d="M${50 - 8 * r},${105 - 24 * r} h${16 * r} v${16 * r} h${16 * r} v${16 * r} h${-16 * r} v${16 * r} h${-16 * r} v${-16 * r} h${-16 * r} v${-16 * r} h${16 * r} z" fill="${fill}"/>`;
const usRoundel = (c: Colours) => {
  const id = `clip${next++}`, stripe = 74 / 7;
  const stripes = Array.from({ length: 7 }, (_, index) => `<rect x="13" y="${68 + index * stripe}" width="74" height="${stripe + 0.2}" fill="${index % 2 ? c.white : c.red}"/>`).join("");
  return `<clipPath id="${id}"><circle cx="50" cy="105" r="37"/></clipPath><g clip-path="url(#${id})">${stripes}<rect x="13" y="68" width="38" height="${stripe * 4}" fill="${c.blue}"/>${[[43, 76], [32, 82], [43, 90], [21, 92], [32, 98], [43, 104], [21, 105]].map(([x, y]) => star(x!, y!, 4.6, c.white)).join("")}</g>`;
};
const roundel = (c: Colours, withHands: boolean) => ({
  us: body(solid(c.us), c.us) + usRoundel(c) + (withHands ? hands(ink, c.white) : ""),
  swiss: body(solid(c.swiss), c.swiss) + `<circle cx="50" cy="105" r="37" fill="${c.swiss}"/>` + `<circle cx="50" cy="105" r="39" fill="none" stroke="${c.white}" stroke-width="3"/>` + cross(c.white) + (withHands ? hands(ink) : ""),
});
const striped = (c: Colours) => {
  const id = `clip${next++}`;
  const bars = Array.from({ length: 5 }, (_, index) => `<rect x="${28 + index * 8.8}" y="0" width="9" height="210" fill="${index % 2 ? c.white : c.red}"/>`).join("");
  return `<clipPath id="${id}"><path d="${TOP} ${LOW}"/></clipPath><g clip-path="url(#${id})">${bars}</g>`;
};
const whole = (c: Colours) => ({
  us: body(striped(c), c.blue) + [[34, 86], [50, 86], [66, 86], [26, 105], [42, 105], [58, 105], [74, 105], [34, 124], [50, 124], [66, 124]].map(([x, y]) => star(x!, y!, 6.5, c.white)).join(""),
  swiss: body(solid(c.swiss), c.swiss) + cross(c.white, 1.15),
});
const others = body(solid(muted), muted) + `<circle cx="50" cy="105" r="37" fill="${paper}"/>` + hands(muted);
const svg = (inner: string, scale = 1) => `<svg width="${106 * scale}" height="${210 * scale}" viewBox="0 0 106 210">${inner}</svg>`;
const variants: [string, { us: string; swiss: string }][] = [
  ["A. flag on the dial, the deck's colors", roundel(ledger, false)],
  ["B. as A, with hands", roundel(ledger, true)],
  ["C. flag over the whole watch, the deck's colors", whole(ledger)],
  ["D. flag on the dial, real flag colors", roundel(real, false)],
  ["E. as D, with hands", roundel(real, true)],
  ["F. flag over the whole watch, real flag colors", whole(real)],
];
const cell = ([name, art]: [string, { us: string; swiss: string }]) => `<section><h2>${name}</h2><div class="row">${[art.us, art.swiss, art.swiss, art.swiss, art.swiss, others].map((inner) => svg(inner)).join("")}</div><div class="row small">${[art.us, art.swiss, art.swiss, art.swiss, art.swiss, others].map((inner) => svg(inner, 0.28)).join("")}</div></section>`;
const page = `<!doctype html><meta charset="utf-8"><style>body{margin:0;background:${paper};color:${ink};font:600 20px sans-serif;display:grid;grid-template-columns:1fr 1fr;gap:18px 30px;padding:20px;width:1560px}h2{font-size:20px;margin:0 0 8px}.row{display:flex;gap:18px}.small{gap:6px;margin-top:10px}</style>${variants.map(cell).join("")}`;
writeFileSync(`${out}/flags.html`, page);
const browser = await chromium.launch();
try {
  const tab = await browser.newPage({ viewport: { width: 1600, height: 1130 } });
  await tab.setContent(page);
  await tab.screenshot({ path: `${out}/flags.png`, fullPage: true });
} finally { await browser.close(); }
