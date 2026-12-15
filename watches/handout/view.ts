// What the handout page on the dev server (HandoutPage.vue) reads, with no
// Vue: the talk's handout from Slidev's routes, and the deck in the page's
// iframe (../docs/handout.md, "The handout page").

import { frontmatterOf } from "../addons/article/plan.ts";
import type { RoutedSlide } from "../addons/article/plan.ts";
import { TEXT_KEY, handoutSlides } from "./text.ts";
import type { HandoutSlide } from "./text.ts";

/** A slide's handout text that does not parse, or a flag that is not
 *  one. */
export interface SlideError {
  readonly no: number;
  readonly message: string;
}

/** The talk's handout, from the dev server's routes. */
export interface TalkHandout {
  /** The slides in the handout, in order. */
  readonly slides: readonly HandoutSlide[];
  readonly errors: readonly SlideError[];
}

/** The handout of the talk whose shown slides are `routes`, as the PDF tool
 *  makes it (`handoutSlides`), but with each slide's error kept, so that
 *  the other slides still show. The text is the preparser's
 *  (../setup/preparser.ts). */
export function talkHandout(routes: readonly RoutedSlide[]): TalkHandout {
  const slides: HandoutSlide[] = [];
  const errors: SlideError[] = [];
  for (const route of routes) {
    const frontmatter = frontmatterOf(route);
    const text = frontmatter[TEXT_KEY];
    const input = {
      no: route.no,
      title: route.meta.slide?.title ?? "",
      frontmatter,
      handoutText: typeof text === "string" ? text : null,
    };
    try {
      slides.push(...handoutSlides([input], null));
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      errors.push({ no: route.no, message });
    }
  }
  return { slides, errors };
}

/** Where the deck in a frame is. */
export interface DeckPlace {
  readonly no: number;
  readonly clicks: number;
  /** The slide's last click. */
  readonly clicksTotal: number;
}

/** A step of the deck, by the name of its nav's function. */
export type DeckStep = "next" | "prev" | "nextSlide" | "prevSlide";

/** `object[key]`, or `undefined` if `object` is not an object. */
function field(object: unknown, key: string): unknown {
  return typeof object === "object" && object !== null
    ? (object as Record<string, unknown>)[key]
    : undefined;
}

/** The nav of the deck in `view`: its `$slidev.nav`, which Slidev puts on
 *  `window.__slidev__` on the dev server only. */
function navOf(view: Window | null): unknown {
  return field(field(view, "__slidev__"), "nav");
}

/** Where the deck in `view` is, or `null` while it loads. */
export function deckPlace(view: Window | null): DeckPlace | null {
  const nav = navOf(view);
  const no = field(nav, "currentSlideNo");
  const clicks = field(nav, "clicks");
  const clicksTotal = field(nav, "clicksTotal");
  return typeof no === "number" &&
    typeof clicks === "number" &&
    typeof clicksTotal === "number"
    ? { no, clicks, clicksTotal }
    : null;
}

/** Calls the deck's nav's `name` with `args`: a step, or `go`. Does
 *  nothing while the deck loads. */
export async function moveDeck(
  view: Window | null,
  name: DeckStep | "go",
  ...args: number[]
): Promise<void> {
  const nav = navOf(view);
  const move = field(nav, name);
  if (typeof move !== "function") return;
  await (move as (...args: number[]) => unknown)(...args);
}

/** The keys of a key press that the page reads. */
export interface KeyPress {
  readonly key: string;
  readonly shiftKey: boolean;
  readonly metaKey: boolean;
  readonly ctrlKey: boolean;
  readonly altKey: boolean;
  /** Where the key went: an element of the page or of the deck's frame. */
  readonly target: unknown;
}

/** Whether `target` takes typed text, so that its keys are not the
 *  page's. By tag name: the target can be in the deck's frame, another
 *  document, whose classes `instanceof` does not know. */
function takesText(target: unknown): boolean {
  const tag = field(target, "tagName");
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
}

/** Whether `press` is a plain key, with no Command, Control or Alt, and
 *  not typed into a field. */
function plain(press: KeyPress): boolean {
  return (
    !press.metaKey &&
    !press.ctrlKey &&
    !press.altKey &&
    !takesText(press.target)
  );
}

/** The step of the deck that `press` makes, as the deck's own keys
 *  (Slidev's `setup/shortcuts.ts`), or `undefined`. */
export function stepOf(press: KeyPress): DeckStep | undefined {
  if (!plain(press)) return undefined;
  switch (press.key) {
    case " ":
      return press.shiftKey ? "prev" : "next";
    case "ArrowRight":
      return press.shiftKey ? "nextSlide" : "next";
    case "ArrowLeft":
      return press.shiftKey ? "prevSlide" : "prev";
    case "PageDown":
      return "next";
    case "PageUp":
      return "prev";
    case "ArrowDown":
      return "nextSlide";
    case "ArrowUp":
      return "prevSlide";
    default:
      return undefined;
  }
}

/** The keys that open the chooser: the keys of the deck's own overview
 *  and its "go to" box. */
const CHOOSER_KEYS = new Set(["o", "`", "g"]);

/** Whether `press` opens the chooser. */
export function opensChooser(press: KeyPress): boolean {
  return plain(press) && !press.shiftKey && CHOOSER_KEYS.has(press.key);
}

/** A slide as the chooser lists it. */
export interface ChooserRow {
  readonly no: number;
  readonly title: string;
  /** What the handout has of it, or its problem; empty if nothing to say. */
  readonly note: string;
  readonly problem: boolean;
}

/** The rows of `rows` (in the talk's order) that `query` names. Digits name
 *  each slide whose number starts with them, so the slide with that number
 *  comes first. Other text names each slide whose title has each of its
 *  words, in any case. An empty query names every slide. */
export function matchingRows(
  rows: readonly ChooserRow[],
  query: string,
): ChooserRow[] {
  const text = query.trim().toLowerCase();
  if (text === "") return [...rows];
  if (/^\d+$/.test(text)) {
    return rows.filter((row) => String(row.no).startsWith(text));
  }
  const words = text.split(/\s+/);
  return rows.filter((row) => {
    const title = row.title.toLowerCase();
    return words.every((word) => title.includes(word));
  });
}
