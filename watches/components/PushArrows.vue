<script setup lang="ts">
// The Keeps Swinging slide's pushes, live, in the watch's layer (global-bottom.vue;
// docs/watch.md, "The Keeps Swinging slide"): an arrow at each contact, the way that
// one part pushes another, and, for a push between a tooth and a stone, its
// line past the fork's pivot, dashed. The slide says what shows, at each
// click (`watchPushes`); `shown` is then its marker for the slide's view
// (`PushMarker` in watch/pushes.ts) and what it shows of the marks
// (`PushesShown`), or `undefined` if none show.
//
// The marks follow the model's clock, as "tick" and "tock" do
// (components/TickTock.vue): at each animation frame this asks the model for
// the mechanism's time, and, if it has moved, the marks there. So an arrow
// comes and goes as its parts touch and part, at once: that is the physics.
// What a click shows or hides fades, as text does. In a figure, `now` gives
// the figure's time; without it, the frame's time. While `paused`, no frame
// runs. Without a model (a still: slide-bottom.vue), the marks are at
// `time`, the still's mechanism time.
//
// The arrow points at where the parts touch, and its shaft lies on the part
// that pushes: an arrow that started at the contact would run across a thin
// part that is pushed (a tooth's prong, a stone) onto the next one, and seem
// to push that. Its tip stops `LEADER_GAP` short of the contact, as a leader
// does, so that the head does not hide the contact (a tooth's tip on a
// stone). It is a mark that says "look here", in the second. The line is a
// reference mark, in muted, dashed as the rest shapes are (REST_DASH in
// watch/generate.ts). The shaft is 4 px, as a leader is
// (../../docs/illustrations.md, "Leaders").
//
// THE TURN. Where a push has a turn, a curved arrow about the fork's pivot
// shows the way that the push turns the fork (`PushTurn`, watch/pushes.ts:
// drawn in the plan and projected). It is solid, in muted, as the drive
// arrow on a wheel is (docs/watch.md, "The drive arrow"): what acts on the
// part. Its line is round-joined, as it is a polyline.
//
// For watch/slide-state.ts: `data-shown` is what the click shows of the
// marks. The marks themselves are the mechanism's phase, as "tick" and
// "tock" are, so they are not compared.
import { computed, onBeforeUnmount, shallowRef, watch as onChange } from "vue";
import { LEADER_GAP } from "../watch/callouts.ts";
import type { WatchModel } from "../watch/model.ts";
import { markShows, pushName } from "../watch/pushes.ts";
import type { PushesShown, PushMark, PushMarker } from "../watch/pushes.ts";

const props = defineProps<{
  model: WatchModel | undefined;
  shown: { marker: PushMarker; names: PushesShown } | undefined;
  /** The time (ms); the frame's without it. */
  now?: (() => number) | undefined;
  /** No frames: a figure that is paused or far from the screen. */
  paused?: boolean;
  /** s: without a model, the mechanism's time of the marks. */
  time?: number | undefined;
}>();

/** The marks at the mechanism's time of the last frame. */
const marks = shallowRef<readonly PushMark[]>([]);
/** The mechanism's time of `marks`, and their marker. */
let marked: { time: number; marker: PushMarker } | undefined;
let request: number | undefined;

/** The marks at mechanism time `time`, if they are not those already. */
function markAt(marker: PushMarker, time: number): void {
  if (marked?.time === time && marked.marker === marker) return;
  marked = { time, marker };
  marks.value = marker.marksAt(time);
}

function frame(stamp: number): void {
  request = undefined;
  const { model, shown } = props;
  if (!model || !shown || props.paused) return;
  markAt(shown.marker, model.mechanismTime(props.now?.() ?? stamp));
  request = requestAnimationFrame(frame);
}

onChange(
  () => [props.model, props.shown, props.paused, props.time] as const,
  ([model, shown, paused, time]) => {
    if (!shown) return;
    if (model) {
      // at once, not at the next frame: a click's marks show with it, and
      // a figure that pauses shows the marks where its time stands
      markAt(
        shown.marker,
        model.mechanismTime(props.now?.() ?? performance.now()),
      );
      if (!paused) request ??= requestAnimationFrame(frame);
    } else if (time !== undefined) {
      markAt(shown.marker, time);
    }
  },
  { immediate: true },
);
onBeforeUnmount(() => {
  if (request !== undefined) cancelAnimationFrame(request);
  request = undefined;
});

/** Slide px: an arrow's length, from its tail to its tip. */
const ARROW_LENGTH = 46;
/** Slide px: the head's length and half its width. */
const HEAD_LENGTH = 18;
const HEAD_HALF = 10;
/** Slide px: the shaft runs this far into the head, so that its round end
 *  does not show past the tip. */
const INTO_HEAD = 4;

type Point = readonly [number, number];

/** "x y", for a path. */
function at(point: Point): string {
  return `${String(point[0])} ${String(point[1])}`;
}

/** A head's path, with its tip at `tip`, pointing the unit way `way`. */
function headPath(tip: Point, way: Point): string {
  const base: Point = [
    tip[0] - way[0] * HEAD_LENGTH,
    tip[1] - way[1] * HEAD_LENGTH,
  ];
  const side: Point = [-way[1] * HEAD_HALF, way[0] * HEAD_HALF];
  return polygonPath([
    tip,
    [base[0] + side[0], base[1] + side[1]],
    [base[0] - side[0], base[1] - side[1]],
  ]);
}

/** A path through `points`. */
function linePath(points: readonly Point[]): string {
  return points
    .map((point, index) => `${index === 0 ? "M" : "L"} ${at(point)}`)
    .join(" ");
}

/** A closed path through `points`. */
function polygonPath(points: readonly Point[]): string {
  return `${linePath(points)} Z`;
}

const drawn = computed(() =>
  marks.value.map((mark) => {
    const way = mark.way;
    const tip: Point = [
      mark.at[0] - way[0] * LEADER_GAP,
      mark.at[1] - way[1] * LEADER_GAP,
    ];
    const tail: Point = [
      tip[0] - way[0] * ARROW_LENGTH,
      tip[1] - way[1] * ARROW_LENGTH,
    ];
    const end: Point = [
      tip[0] - way[0] * (HEAD_LENGTH - INTO_HEAD),
      tip[1] - way[1] * (HEAD_LENGTH - INTO_HEAD),
    ];
    const shows = markShows(mark, props.shown?.names ?? []);
    return {
      key: pushName(mark.push),
      shows,
      shaft: `M ${at(tail)} L ${at(end)}`,
      head: headPath(tip, way),
      line: mark.line ? linePath(mark.line.ends) : null,
      turn: mark.turn
        ? {
            shaft: linePath(mark.turn.shaft),
            head: polygonPath(mark.turn.head),
          }
        : null,
    };
  }),
);

/** What the click shows, for watch/slide-state.ts. */
const shownData = computed(() => {
  const names = props.shown?.names;
  if (names === undefined) return "none";
  return names === "all" ? "all" : names.join(", ");
});
</script>

<template>
  <Transition name="push-arrows">
    <svg
      v-if="shown"
      class="push-arrows in-figure"
      viewBox="0 0 980 552"
      aria-hidden="true"
      :data-shown="shownData"
    >
      <!-- in-figure: an article's figure shows the arrows over the picture,
           and makes room for them. The lines first, under every arrow. Each
           mark keeps its element while it touches, keyed by its push. -->
      <path
        v-for="mark in drawn.filter((each) => each.line !== null)"
        :key="`line ${mark.key}`"
        class="push-line"
        :class="{ 'push-off': !mark.shows.line }"
        :d="mark.line ?? ''"
      />
      <g
        v-for="mark in drawn.filter((each) => each.turn !== null)"
        :key="`turn ${mark.key}`"
        class="push-turn"
        :class="{ 'push-off': !mark.shows.turn }"
      >
        <path class="turn-shaft" :d="mark.turn?.shaft ?? ''" />
        <path class="turn-head" :d="mark.turn?.head ?? ''" />
      </g>
      <g
        v-for="mark in drawn"
        :key="mark.key"
        class="push-arrow"
        :class="{ 'push-off': !mark.shows.push }"
      >
        <path class="push-shaft" :d="mark.shaft" />
        <path class="push-head" :d="mark.head" />
      </g>
    </svg>
  </Transition>
</template>

<style scoped>
.push-arrows {
  position: absolute;
  inset: 0;
  width: 980px;
  height: 552px;
  pointer-events: none;
  overflow: visible;
}
/* What a click shows or hides fades, as text does; what the mechanism's
   touch makes or ends shows at once (v-for). The layer comes in with the
   slide's text, after the camera, and goes with the old slide's. */
.push-line,
.push-turn,
.push-arrow {
  transition: opacity var(--text-fade) ease-out;
}
.push-off {
  opacity: 0;
}
.push-arrows-leave-active {
  transition: opacity var(--text-fade) ease-in;
}
.push-arrows-enter-active {
  transition: opacity var(--text-fade) ease-out
    max(var(--text-fade), var(--watch-text-delay, 0s));
}
.push-arrows-leave-to,
.push-arrows-enter-from {
  opacity: 0;
}
.push-line {
  fill: none;
  stroke: var(--palette-muted);
  stroke-width: 3;
  stroke-dasharray: 8 6;
  stroke-linecap: round;
}
.turn-shaft {
  fill: none;
  stroke: var(--palette-muted);
  stroke-width: 4;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.turn-head {
  fill: var(--palette-muted);
  stroke: var(--palette-muted);
  stroke-width: 2;
  stroke-linejoin: round;
}
.push-shaft {
  fill: none;
  stroke: var(--palette-second);
  stroke-width: 4;
  stroke-linecap: round;
}
.push-head {
  fill: var(--palette-second);
  stroke: var(--palette-second);
  stroke-width: 2;
  stroke-linejoin: round;
}
</style>
