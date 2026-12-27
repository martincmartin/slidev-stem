// The article's rules for the watch talk (watch/article.ts), on the real
// slides: the default figures, the marks, the picture's box and the
// `article` settings; and every slide's article text.

import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import {
  MARKDOWN,
  noteIsArticleText,
  articleCommentText,
  parseArticleText,
} from "../addons/article/comment.ts";
import {
  BOARD_SWING_TOP,
  BUTTON_WORDS,
  defaultFigures,
  figureMarks,
  figureSettings,
  frameKey,
  pictureBox,
  pictureKey,
  SLIDER_WORDS,
  speedUpWords,
  stepSettings,
} from "./article.ts";
import {
  articleSections,
  articleText,
  articleWords,
  markdownPage,
} from "./article-text.ts";
import { copyRich, readerHtml } from "./reader-text.ts";
import type { PageBlock } from "../addons/article/plan.ts";
import { historyOf } from "../addons/article/frontmatter.ts";
import { deckSlides, slideFrontmatter } from "./deck.ts";
import { voyageState } from "./state.ts";
import { makeGlobe } from "../globe/model.ts";
import { makeArt } from "./art.ts";

/** The deck's art: the watch and the globe. */
const watch = makeArt(makeGlobe).art;
const slides = await deckSlides();

function totalClicks(frontmatter: Record<string, unknown>): number {
  return Number(frontmatter["clicks"] ?? 0);
}

async function defaultsOf(title: string): Promise<number[]> {
  const frontmatter = await slideFrontmatter(title);
  return defaultFigures(watch, frontmatter, totalClicks(frontmatter));
}

test("the default figures are the end of each build-up", async () => {
  // the board comes (1), the board curls (2), and the spring swings again
  // (3): the curl and the swing are one run
  assert.deepEqual(await defaultsOf("Hairspring"), [0, 1, 3]);
  // text only after click 0: one figure, at the end
  assert.deepEqual(await defaultsOf("Balance Wheel"), [3]);
  // the escape wheel alone (1) takes pieces away; then they come back (the
  // fork, rocked by hand, and the balance), and the hand and its ghost add
  // to them
  assert.deepEqual(await defaultsOf("Escapement"), [0, 8]);
  // the camera zooms in at 2 and out at 5
  assert.deepEqual(await defaultsOf("Hour Hand"), [1, 4, 5]);
});

test("a slide with no watch and no board is one run, with no box", () => {
  const frontmatter = { clicks: 5 };
  assert.deepEqual(defaultFigures(watch, frontmatter, 5), [5]);
  assert.equal(pictureBox(watch, frontmatter, 5), null);
  assert.equal(pictureKey(frontmatter, 5), null);
});

test("the cover's figure shows the whole watch, which the slide cuts", () => {
  const cover = slides.find((slide) => slide.frontmatter["layout"] === "cover");
  assert.ok(cover);
  const [width] = watch.scene.slide;
  const talk = { ...cover.frontmatter, article: undefined };
  assert.equal(pictureBox(watch, talk, 0)?.right, width);
  const box = pictureBox(watch, cover.frontmatter, 0);
  assert.ok(box && box.left > 0 && box.right < width);
  assert.notEqual(pictureKey(cover.frontmatter, 0), pictureKey(talk, 0));
});

test("where the slide cuts the watch, the crop centres it up and down", async () => {
  // the strap and the one-step wheel run past the slide's top and bottom;
  // the case (the view's fit) sits below the title's space
  const gearTrain = await slideFrontmatter("Gear Train");
  const box = pictureBox(watch, gearTrain, 1);
  assert.ok(box);
  const [, height] = watch.scene.slide;
  assert.equal(box.bottom, height);
  assert.ok(box.top > 100, `top ${String(box.top)}`);
});

test("a figure marks what its run flashed, but not when that is everything", async () => {
  // flashed at click 0, marked at the run's end
  const balance = await slideFrontmatter("Balance Wheel");
  assert.deepEqual(figureMarks(watch, balance, 3), [
    "balance wheel",
    "balance staff",
  ]);
  // the Hairspring slide flashes the whole oscillator, and shows only the
  // spring: no mark
  assert.deepEqual(
    figureMarks(watch, await slideFrontmatter("Hairspring"), 0),
    [],
  );
  // both stages of the motion works
  assert.deepEqual(figureMarks(watch, await slideFrontmatter("Hour Hand"), 4), [
    "cannon pinion",
    "minute wheel",
    "minute pinion",
    "hour wheel",
  ]);
});

test("an article setting replaces the default mark", () => {
  const frontmatter = {
    art: ["balance wheel", "hairspring"],
    artFlash: ["balance wheel"],
    article: { 0: { mark: ["hairspring"] } },
  };
  assert.deepEqual(figureMarks(watch, frontmatter, 0), ["hairspring"]);
  const none = { ...frontmatter, article: { 0: { mark: false } } };
  assert.deepEqual(figureMarks(watch, none, 0), []);
});

test("the article settings are checked", () => {
  assert.deepEqual(figureSettings({}, 0), {
    mark: null,
    slider: null,
    button: null,
    action: null,
    speedUp: null,
    view: null,
  });
  assert.deepEqual(figureSettings({ article: { 2: { slider: "curl" } } }, 2), {
    mark: null,
    slider: "curl",
    button: null,
    action: null,
    speedUp: null,
    view: null,
  });
  assert.equal(
    figureSettings({ article: { 2: { button: "release" } } }, 2).button,
    "release",
  );
  assert.deepEqual(
    figureSettings({ article: { 0: { view: ["case band"] } } }, 0).view,
    { fit: ["case band"] },
  );
  assert.throws(() => figureSettings({ article: { x: {} } }, 0), /article/);
  assert.throws(
    () => figureSettings({ article: { 1: { zoom: 2 } } }, 1),
    /mark, or slider, or button, or action, or speedUp, or view/,
  );
  assert.equal(
    figureSettings({ article: { 2: { action: "rock" } } }, 2).action,
    "rock",
  );
  assert.throws(
    () => figureSettings({ article: { 2: { action: "spin" } } }, 2),
    /article\.2\.action/,
  );
  assert.equal(
    figureSettings({ article: { 5: { speedUp: 120 } } }, 5).speedUp,
    120,
  );
  // its words say whole minutes: an odd speed-up would say 30.5 minutes
  for (const wrongSpeed of [1, 61, 2.5, "fast"]) {
    assert.throws(
      () => figureSettings({ article: { 5: { speedUp: wrongSpeed } } }, 5),
      /article\.5\.speedUp/,
    );
  }
  assert.deepEqual(speedUpWords(120), {
    label: "Speed up: an hour in 30 seconds",
    undo: "Back to real time",
  });
  assert.equal(speedUpWords(1440).label, "Speed up: 12 hours in 30 seconds");
  assert.equal(speedUpWords(10).label, "Speed up: 5 minutes in 30 seconds");
  assert.throws(
    () => figureSettings({ article: { 1: { view: 3 } } }, 1),
    /article\.1\.view/,
  );
  assert.throws(
    () => figureSettings({ article: { 1: { slider: "spin" } } }, 1),
    /curl or twist or wind/,
  );
  assert.throws(
    () => figureSettings({ article: { 1: { button: "go" } } }, 1),
    /article\.1\.button/,
  );
  assert.throws(
    () => figureSettings({ article: { 0: { button: "release" } } }, 0),
    /click after 0/,
  );
});

test("a figure of the globe shows its disc, and a story map's the whole slide", async () => {
  const [width, height] = watch.scene.slide;
  const whole = { left: 0, top: 0, right: width, bottom: height };
  // the parser leaves out hidden slides, so these are shown ones
  const america = await slideFrontmatter(
    "Age of Sail: Longitude Was Guesswork",
  );
  // South America: the globe whole, narrower than the slide
  const globe = pictureBox(watch, america, 0);
  assert.ok(globe && globe.left > 0 && globe.right < width);
  for (const title of ["Hunt for Juan Fernández Island, 1741"]) {
    const frontmatter = await slideFrontmatter(title);
    // the last click, the punchline's: the figure shows the map, not the
    // screen, which is not `in-figure`
    const last = totalClicks(frontmatter);
    assert.deepEqual(pictureBox(watch, frontmatter, last), whole, title);
  }
});

test("every picture's box is inside the slide, and holds something", () => {
  const [width, height] = watch.scene.slide;
  for (const { title, frontmatter } of slides) {
    for (let clicks = 0; clicks <= totalClicks(frontmatter); clicks++) {
      const box = pictureBox(watch, frontmatter, clicks);
      if (!box) continue;
      const where = `${title} @${String(clicks)}`;
      assert.ok(box.left >= 0 && box.top >= 0, where);
      assert.ok(box.right <= width && box.bottom <= height, where);
      assert.ok(
        box.right - box.left > 100 && box.bottom - box.top > 100,
        where,
      );
    }
  }
});

test("every slide's article text parses, comes before the note, and names real pieces", () => {
  const names = new Set(watch.scene.pieces.map((piece) => piece.name));
  for (const { title, frontmatter, content, note } of slides) {
    assert.ok(
      !noteIsArticleText(note),
      `${title}: the article text is the last comment`,
    );
    const text = articleCommentText(content);
    const clicks = totalClicks(frontmatter);
    if (text !== null) {
      for (const part of parseArticleText(text)) {
        assert.ok(
          part.clicks <= clicks,
          `${title}: a part after the last click`,
        );
        for (const block of part.blocks) {
          if (block.kind !== "figure" || block.to === null) continue;
          assert.ok(
            block.to <= clicks,
            `${title}: a figure after the last click`,
          );
        }
      }
    }
    for (let click = 0; click <= clicks; click++) {
      for (const name of figureSettings(frontmatter, click).mark ?? []) {
        assert.ok(
          names.has(name),
          `${title} @${String(click)}: no piece ${name}`,
        );
      }
    }
  }
});

test(`every slide's history line is text, with "c." before each year`, () => {
  for (const { title, frontmatter } of slides) {
    const history = historyOf(frontmatter);
    for (const year of history?.matchAll(/(\S*\s*)\b(\d{3,4})\b/g) ?? []) {
      assert.equal(
        year[1],
        "c. ",
        `${title}: "${history ?? ""}": a bare ${year[2] ?? ""} reads as any number`,
      );
    }
  }
});

test("every figure of the article has alt text", () => {
  const figures = markdownPage(slides, watch).filter(
    (block) => block.kind === "figure",
  );
  assert.ok(figures.length > 0, "the article has no figures");
  assert.deepEqual(
    figures.filter((figure) => !figure.alt).map((figure) => figure.id),
    [],
    "each figure needs alt text: a [figure: …] marker (docs/article.md)",
  );
});

test("a figure with steps has no button, and each button has a figure of its click alone", () => {
  const settings = { article: { 3: { button: "slow motion" } } };
  assert.equal(stepSettings(settings, [3], 3).button, "slow motion");
  assert.equal(
    stepSettings(settings, [3, 4, 5, 6], 3).button,
    null,
    "its steps play the change",
  );
  // a button that no figure of its click alone shows does nothing
  const shown = slides.filter((slide) => slide.frontmatter["hide"] !== true);
  const figures = markdownPage(slides, watch).flatMap((block) =>
    block.kind === "figure" ? [block] : [],
  );
  shown.forEach(({ title, frontmatter }, index) => {
    const article = frontmatter["article"];
    if (typeof article !== "object" || article === null) return;
    for (const key of Object.keys(article)) {
      const clicks = Number(key);
      if (figureSettings(frontmatter, clicks).button === null) continue;
      assert.ok(
        figures.some(
          (figure) =>
            figure.slide === index + 1 &&
            figure.steps.length === 1 &&
            figure.steps[0] === clicks,
        ),
        `${title}: article.${key}.button has no figure of click ${key} alone; a figure with steps plays its steps`,
      );
    }
  });
});

test("the text export names each figure's controls in their own words", () => {
  const text = articleText(slides, watch);
  for (const words of Object.values(SLIDER_WORDS)) {
    assert.ok(text.includes(`"${words.label}"`), words.label);
  }
  for (const words of [
    ...Object.values(BUTTON_WORDS),
    speedUpWords(120),
    speedUpWords(1440),
  ]) {
    assert.ok(text.includes(`"${words.label}"`), words.label);
  }
});

test("the authored text export has no alt text, no credit, and no word that the export adds", () => {
  const text = articleText(slides, watch, { kind: "all" }, "authored");
  for (const added of [
    "[Figure:",
    "Controls:",
    "The reader steps through it",
    "It plays by itself",
    "Aside:",
    "Credit:",
    "Caption, step",
    "(no alt text)",
  ]) {
    assert.ok(!text.includes(added), added);
  }
  for (const block of markdownPage(slides, watch)) {
    if (block.kind === "figure" && block.alt) {
      assert.ok(!text.includes(block.alt.trim()), block.alt);
    }
    if (block.kind === "credit") {
      assert.ok(!text.includes(block.text.trim()), block.text);
    }
  }
});

test("each relative link in the article text goes to a part's page, and to an anchor on it, from the page that it is on", () => {
  // a page's address, as the router and the static host give it: with a
  // slash at its end (addons/article/setup/routes.ts); the deck's base
  // differs between hosts, so a link must not name it
  const site = "https://example.invalid/base/";
  const pages = Array.from(
    { length: articleWords(slides, watch).length },
    (_, index) =>
      markdownPage(slides, watch, { kind: "part", number: index + 1 }),
  );
  // the anchors of each page: its parts', headings' and figures' ids
  const anchors = pages.map(
    (page) =>
      new Set(page.flatMap((block) => ("id" in block ? [block.id] : []))),
  );
  const partPath = /^\/base\/article\/(\d+)\/$/;
  let links = 0;
  for (const [index, page] of pages.entries()) {
    const part = index + 1;
    const pageUrl = `${site}article/${String(part)}/`;
    const texts = page.flatMap((block): readonly string[] => {
      switch (block.kind) {
        case "prose":
          return [
            block.text,
            ...block.asides.flatMap((aside) => [aside.title, aside.text]),
          ];
        case "credit":
          return [block.text];
        case "quote":
          return block.lines;
        case "figure":
          return block.captions.flatMap((caption) => caption ?? []);
        default:
          return [];
      }
    });
    for (const text of texts) {
      for (const [, href = ""] of MARKDOWN.render(text).matchAll(
        /href="([^"]*)"/g,
      )) {
        if (URL.canParse(href)) continue;
        links++;
        const url = new URL(href, pageUrl);
        const target = Number(partPath.exec(url.pathname)?.[1] ?? 0);
        const targetAnchors = anchors[target - 1];
        assert.ok(
          targetAnchors,
          `part ${String(part)}: "${href}" does not go to a part's page; write ../2/ for part 2`,
        );
        const anchor = decodeURIComponent(url.hash.slice(1));
        assert.ok(
          anchor === "" || targetAnchors.has(anchor),
          `part ${String(part)}: "${href}" names no heading or figure on part ${String(target)}'s page`,
        );
      }
    }
  }
  assert.ok(links > 0, "the article text has relative links");
});

test("the rich text export has headings and italics, not Markdown's marks", () => {
  const text = articleText(slides, watch, { kind: "part", number: 1 });
  const html = readerHtml(text);
  const headings = text.match(/^### .*/gm) ?? [];
  assert.ok(headings.length > 0, "part 1 has headings");
  assert.equal(html.match(/<h3>/g)?.length, headings.length);
  assert.ok(html.includes("<em>"), "italics");
  assert.ok(!/^#/m.test(html), "no Markdown heading");
});

/** JavaScript for Automation: each type's text on the pasteboard that the
 *  first argument names, as JSON; then the pasteboard is released. */
const READ_PASTEBOARD = `
ObjC.import("AppKit");
function run(argv) {
  const pasteboard = $.NSPasteboard.pasteboardWithName(argv[0]);
  const types = {};
  for (const type of ObjC.deepUnwrap(pasteboard.types)) {
    types[type] = ObjC.unwrap(pasteboard.stringForType(type)) ?? null;
  }
  pasteboard.releaseGlobally;
  return JSON.stringify(types);
}`;

test(
  "the copy is HTML, RTF and plain text with no Markdown marks",
  { skip: process.platform !== "darwin" && "the clipboard is macOS's" },
  () => {
    // a pasteboard of the test's own, not the clipboard
    const pasteboard = `watches-article-test-${String(process.pid)}`;
    copyRich(
      articleText(slides, watch, { kind: "part", number: 1 }),
      pasteboard,
    );
    const read: unknown = JSON.parse(
      execFileSync(
        "osascript",
        ["-l", "JavaScript", "-e", READ_PASTEBOARD, pasteboard],
        { encoding: "utf8" },
      ),
    );
    assert.ok(typeof read === "object" && read !== null);
    const typed = (type: string): string => {
      const text: unknown = Reflect.get(read, type);
      assert.equal(typeof text, "string", `${type} on the pasteboard`);
      return String(text);
    };
    assert.ok(typed("public.html").includes("<h3>Hairspring</h3>"));
    assert.ok(typed("public.rtf").startsWith("{\\rtf1"));
    const plain = typed("public.utf8-plain-text");
    assert.ok(plain.includes("Hairspring\n"), plain.slice(0, 200));
    assert.ok(!/^#|_hairspring_/m.test(plain), "no Markdown marks");
    // the characters are kept: textutil read the HTML as UTF-8
    assert.ok(plain.includes("it’s"), "a curly apostrophe");
  },
);

test("the text export finds one slide's section by its title, in any case", () => {
  const page = markdownPage(slides, watch, {
    kind: "sections",
    first: "  hour HAND ",
    last: "  hour HAND ",
  });
  assert.deepEqual(
    page.flatMap((block) => (block.kind === "heading" ? [block.text] : [])),
    ["Hour Hand"],
  );
  assert.equal(page[0]?.kind, "heading", "the section starts at its heading");
  assert.ok(page.some((block) => block.kind === "prose"));
  const [counted, ...more] = articleWords(slides, watch, {
    kind: "sections",
    first: "hour hand",
    last: "hour hand",
  });
  assert.ok(counted, "a section's word count has a row");
  assert.equal(more.length, 0, "a section's word count has one row");
  assert.equal(counted.title, "Hour Hand");
  assert.ok(counted.words.body > 0, "the section has words");
  const part1 = articleSections(slides, watch).find(
    ({ input }) => input.title === "How a Mechanical Watch Keeps Time",
  );
  assert.ok(part1?.titles.includes("Mechanical Marvels"), "--list-sections");
  assert.deepEqual(
    markdownPage(slides, watch, {
      kind: "sections",
      first: "mechanical marvels",
      last: "mechanical marvels",
    }),
    markdownPage(slides, watch, {
      kind: "sections",
      first: "How a Mechanical Watch Keeps Time",
      last: "How a Mechanical Watch Keeps Time",
    }),
    "--section takes a title on the slide or in the article",
  );
  assert.throws(
    () =>
      markdownPage(slides, watch, {
        kind: "sections",
        first: "No Such",
        last: "No Such",
      }),
    /no slide in the article has the title "No Such", or one that starts with it; its titles:\n.*Hour Hand/s,
  );
});

test("the text export gives a part up to and including a section", () => {
  const headings = (page: readonly PageBlock[]): string[] =>
    page.flatMap((block) => (block.kind === "heading" ? [block.text] : []));
  const through = (title: string): PageBlock[] =>
    markdownPage(slides, watch, { kind: "sections", first: null, last: title });
  const part = (number: number): PageBlock[] =>
    markdownPage(slides, watch, { kind: "part", number });
  const toBalance = through("balance wheel");
  assert.deepEqual(headings(toBalance), ["Hairspring", "Balance Wheel"]);
  assert.deepEqual(
    toBalance,
    part(1).slice(0, toBalance.length),
    "part 1, from its start",
  );
  const toNewton = through("Sir Isaac Newton’s Doubts, 1714");
  assert.equal(headings(toNewton).at(-1), "Sir Isaac Newton’s Doubts, 1714");
  assert.deepEqual(
    toNewton,
    part(2).slice(0, toNewton.length),
    "part 2, from its start, with nothing from part 1",
  );
  assert.throws(() => through("No Such"), /no slide in the article/);
  assert.deepEqual(
    through("sir isaac"),
    toNewton,
    "--through takes a title's start",
  );
});

test("the text export gives the sections from one through another", () => {
  const headings = (page: readonly PageBlock[]): string[] =>
    page.flatMap((block) => (block.kind === "heading" ? [block.text] : []));
  const sections = (first: string, last: string): PageBlock[] =>
    markdownPage(slides, watch, { kind: "sections", first, last });
  assert.deepEqual(headings(sections("hairspring", "balance wheel")), [
    "Hairspring",
    "Balance Wheel",
  ]);
  const whole = markdownPage(slides, watch);
  const across = sections("balance wheel", "Sir Isaac Newton’s Doubts, 1714");
  const start = whole.findIndex(
    (block) => block.kind === "heading" && block.text === "Balance Wheel",
  );
  assert.deepEqual(
    across,
    whole.slice(start, start + across.length),
    "across parts, as the whole article has them",
  );
  assert.ok(
    across.some((block) => block.kind === "part"),
    "with the next part's heading",
  );
  assert.equal(headings(across).at(-1), "Sir Isaac Newton’s Doubts, 1714");
  assert.throws(
    () => sections("balance wheel", "hairspring"),
    /the section "hairspring" comes before "balance wheel"/,
  );
});

test("the text export finds a section by a unique start of its title", () => {
  const section = (title: string): PageBlock[] =>
    markdownPage(slides, watch, {
      kind: "sections",
      first: title,
      last: title,
    });
  assert.deepEqual(
    section(" HUNT for "),
    section("Hunt for Juan Fernández Island, 1741"),
  );
  assert.deepEqual(
    section("mechanical"),
    section("Mechanical Marvels"),
    "the start of the title on the slide",
  );
  assert.throws(
    () => section("gear"),
    /more than one slide has a title that starts with "gear":\n {2}Gears\n {2}Gear Train$/,
  );
  assert.throws(
    () => section("hou"),
    /no slide in the article has the title "hou", and a title's start needs 4 characters; its titles:/,
  );
});

test("a reader can step to each leg of a voyage, and no voyage plays by itself", () => {
  const shown = slides.filter((slide) => slide.frontmatter["hide"] !== true);
  const page = markdownPage(slides, watch);
  let voyages = 0;
  shown.forEach(({ title, frontmatter }, index) => {
    // the clicks that sail a leg: where the last leg that shows changes
    const legClicks: number[] = [];
    let before: string | null = null;
    for (let clicks = 0; clicks <= totalClicks(frontmatter); clicks++) {
      const { leg } = voyageState(frontmatter, clicks);
      if (leg !== before && leg !== null) legClicks.push(clicks);
      before = leg;
    }
    if (legClicks.length === 0) return;
    voyages++;
    const figures = page
      .filter((block) => block.kind === "figure")
      .filter((figure) => figure.slide === index + 1);
    const steps = new Set(figures.flatMap((figure) => figure.steps));
    for (const clicks of legClicks) {
      assert.ok(
        steps.has(clicks),
        `${title}: no figure shows the leg at ${String(clicks)}`,
      );
    }
    assert.ok(
      figures.every((figure) => !figure.play),
      `${title}: the reader controls the story`,
    );
  });
  // the Hunt for Juan Fernández slide, at least
  assert.ok(voyages > 0, "no shown slide has a voyage");
});

test("the Hairspring slide's crops: the curl's room is the curl's alone", async () => {
  // the hairspring (clicks 0 and 3) keeps one crop, so it keeps its place
  // and size; the board over the pool and the curl have crops of their own
  const hairspring = await slideFrontmatter("Hairspring");
  const keys = [0, 1, 2, 3].map((clicks) => frameKey(hairspring, clicks));
  assert.equal(keys[0], keys[3]);
  assert.equal(new Set(keys).size, 3);
  const top = (clicks: number): number =>
    pictureBox(watch, hairspring, clicks)?.top ?? Number.NaN;
  // only the curl rises to the slide's top; the board over the pool starts
  // at the top of its swing, not at the hairspring that it covers
  assert.equal(top(2), 0);
  assert.ok(top(1) > 120, String(top(1)));
  for (const clicks of [0, 1, 3]) assert.ok(top(clicks) > 50, String(clicks));
});

test("the board's crop starts at the top of its swing, as the drawing says", async () => {
  const svg = await readFile(
    new URL("../public/diving-board.svg", import.meta.url),
    "utf8",
  );
  const found = /data-swing-top="([^"]+)"/.exec(svg.slice(0, 2000));
  assert.ok(found?.[1], "no data-swing-top on the SVG's root");
  assert.equal(Number(found[1]), BOARD_SWING_TOP);
});
