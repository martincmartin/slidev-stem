// What the screen shows now, for tools/navcheck.ts: the contract is in
// ../docs/navigation.md, "Diagnostic: exhaustive navigation". `settled` must be
// the same however a (slide, click) is reached; each `continuous` number must
// move without a cut; `busy` is true while a story animation (the board's bend
// or curl, a story map's voyage) or a camera move still runs, so the check
// waits for it; and while a press would jump (`pressJumps`:
// ../docs/navigation.md, "A press during a move"), so that a check that waits
// for it presses a step.

import type { Flight } from "../webgl/flight.ts";
import { mix } from "../webgl/math.ts";
import type { Stage } from "../webgl/stage.ts";
import type { WatchModelState } from "./model.ts";

export interface SlideState {
  settled: Record<string, string | number | boolean>;
  continuous: Record<string, number>;
  busy: boolean;
}

// What the watch's layer (global-bottom.vue) gives the scripts that drive the
// deck. Here, not in the layer, so that a script's types see them too.
declare global {
  interface Window {
    /** For the measurement scripts. */
    watchStage?: Stage<WatchModelState>;
    /** For tools/navcheck.ts (../docs/navigation.md, "Diagnostic:
     *  exhaustive navigation") and art/print-check.ts. */
    slideState?: () => SlideState;
  }
}

/** The element's opacity on the screen: its own times its ancestors'. */
function shownOpacity(element: Element | null): number {
  let opacity = 1;
  for (let at = element; at; at = at.parentElement) {
    opacity *= Number(getComputedStyle(at).opacity);
  }
  return element ? opacity : 0;
}

/** The diving boards on the screen (a hidden slide's are not). */
function shownBoards(): HTMLElement[] {
  return [...document.querySelectorAll<HTMLElement>(".diving-board")].filter(
    (host) => host.offsetParent !== null,
  );
}

function layerOpacity(boards: HTMLElement[], layer: string): number {
  return Math.max(
    0,
    ...boards.map((host) =>
      shownOpacity(host.querySelector(`[data-layer="${layer}"]`)),
    ),
  );
}

/** How much of the watch's layer the slide on the screen covers: the alpha of
 *  its paper. A slide with the watch or the board is see-through (0). */
function slideCover(): number {
  const layout = [
    ...document.querySelectorAll(".slidev-page .slidev-layout"),
  ].find((element) => (element as HTMLElement).offsetParent !== null);
  if (!layout) return 0;
  const colour = getComputedStyle(layout).backgroundColor;
  const parts = /rgba?\(([^)]*)\)/.exec(colour)?.[1]?.split(",") ?? [];
  return parts.length === 4 ? Number(parts[3]) : 1;
}

/** A flight's camera numbers as its progress, from where it set out to
 *  where it goes, by the share of its time (`fraction`). */
function flightProgress(
  flight: Flight,
  fraction: number,
): { scale: number; tilt: number; turn: number } {
  const [from, to] = [flight.along(0), flight.along(1)];
  return {
    scale: mix(from.view.scale, to.view.scale, fraction),
    tilt: mix(from.tilt, to.tilt, fraction),
    turn: mix(from.turn, to.turn, fraction),
  };
}

export function slideState(
  stage: Stage<WatchModelState> | undefined,
  canvas: HTMLCanvasElement | null,
  shown: string,
  /** Whether a press now would be a jump (global-bottom.vue). */
  pressJumps: boolean,
): SlideState {
  const now = performance.now();
  const boards = shownBoards();
  const settled: SlideState["settled"] = { watch: shown };
  // what the slide's paper hides of the watch's layer, which is under it
  const seen = 1 - slideCover();
  const continuous: SlideState["continuous"] = {
    "watch opacity": seen * shownOpacity(canvas),
    "board picture": seen * layerOpacity(boards, "board"),
    "rest shape": seen * layerOpacity(boards, "rest"),
    "rest callout": seen * layerOpacity(boards, "rest-callout"),
  };
  let busy = pressJumps;
  if (stage?.hasState) {
    const values = stage.valuesAt(now);
    if (shown !== "null") {
      // a hidden watch keeps its last values: they are not on the screen
      settled["view"] = values.view.name;
      settled["tilt"] = values.tilt;
      settled["turn"] = values.turn;
      // what is on the screen, once nothing fades
      settled["shown"] = [...values.keep]
        .map((mesh) => mesh.name)
        .sort()
        .join(", ");
      // a flight zooms out and back in, and turns along a great circle: its
      // numbers leave the range between its ends, as the rule for a
      // `continuous` number does not allow. So during a flight they are its
      // progress (`flightProgress`): a cut still shows, and the ends are
      // the real values
      const flying = stage.flightAt(now);
      const camera = flying
        ? flightProgress(flying.flight, flying.fraction)
        : { scale: values.view.scale, tilt: values.tilt, turn: values.turn };
      continuous["view scale"] = camera.scale;
      continuous["tilt"] = camera.tilt;
      continuous["turn"] = camera.turn;
    }
    if (stage.movingAt(now)) busy = true;
  }
  // whether the words "tick" and "tock" show at the strikes: each word's
  // opacity is the phase of the mechanism, so it is not `continuous`
  const tickTock = document.querySelector<HTMLElement>(".tick-tock");
  const words = tickTock?.dataset["shown"];
  if (words !== undefined) settled["tick-tock"] = words;
  // what the click shows of the pushes' arrows (components/PushArrows.vue);
  // the arrows themselves are the mechanism's phase, as the words are
  const pushes = document.querySelector<SVGElement>(".push-arrows");
  const pushesShown = pushes?.dataset["shown"];
  if (pushesShown !== undefined) settled["pushes"] = pushesShown;
  // the time scale (components/TimeScale.vue): its number is a gauge, which
  // changes at once, not a fade, so it is `settled`; it waits for the
  // number to reach the click's speed-up. The time scale itself fades
  const timeScale = document.querySelector<HTMLElement>(".time-scale");
  if (timeScale) {
    settled["time scale"] = Number(timeScale.dataset["speedUp"]);
    continuous["time scale opacity"] = seen * shownOpacity(timeScale);
    if (timeScale.dataset["busy"] === "true") busy = true;
  }
  // the story maps over the globe (components/StoryMaps.vue): each map's
  // fade, and, while it shows, its marks' fades and its voyage. A map that
  // does not show keeps its last marks: they are not on the screen
  const maps = document.querySelectorAll<SVGGElement>(
    ".watch-layer .story-maps > g[data-map]",
  );
  for (const map of maps) {
    const name = map.dataset["map"] ?? "";
    const opacity = Number(map.getAttribute("opacity"));
    continuous[`${name} map`] = seen * opacity;
    if (opacity === 0) continue;
    const marks = map.querySelectorAll<SVGGElement>(".mark[data-mark]");
    for (const mark of marks) {
      const markName = mark.dataset["mark"] ?? "";
      continuous[`${name}: ${markName}`] =
        seen * opacity * Number(mark.getAttribute("opacity") ?? 0);
    }
    settled[`${name} marks`] = [...marks]
      .filter((mark) => mark.getAttribute("visibility") === "visible")
      .map((mark) => mark.dataset["mark"])
      .join(", ");
    settled[`${name} legs`] = Number(map.dataset["legs"]);
    settled[`${name} ship`] = map.dataset["ship"] ?? "";
    const count = map.querySelector(
      '.mark[visibility="visible"] .count-number',
    )?.textContent;
    if (count) settled[`${name} count`] = count;
  }
  // the labels that ride the globe on the Longitude From Time slide: where they
  // are
  const noonPlaces = document.querySelector<SVGGElement>(
    ".watch-layer .story-maps .noon-labels",
  )?.dataset["places"];
  if (noonPlaces) settled["noon labels"] = noonPlaces;
  for (const host of boards) {
    const phase = host.dataset["phase"];
    if (phase !== undefined) settled["board"] = phase;
    if (host.dataset["busy"] === "true") busy = true;
  }
  return { settled, continuous, busy };
}
