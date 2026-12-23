<script setup lang="ts">
// A share, as a row of watches with their makers' flags
// (docs/slide-patterns.md, "A share as a row of watches"; the logic is in
// watch/watch-row.ts). The slide gives the makers, from the left, the number of
// watches in the row, and a step for each click: what the row counts, and each
// maker's share of it. The last step stays for the clicks after it.
import { useSlideContext } from "@slidev/client";
import { computed } from "vue";
import {
  acrossRow,
  DRAWING,
  runsOf,
  type Maker,
  type RowStep,
  type Run,
} from "../watch/watch-row.ts";

const props = defineProps<{
  makers: readonly Maker[];
  steps: readonly RowStep[];
  /** The number of watches in the row. */
  length: number;
}>();

const runsAtStep = props.steps.map((step) =>
  runsOf(props.makers, step, props.length),
);

// The click of this slide, or of the printed page: never the global nav.
const { $clicks } = useSlideContext();
const shownStep = computed(() =>
  Math.min($clicks.value, props.steps.length - 1),
);
const runs = computed(() => runsAtStep[shownStep.value] ?? []);

/** Where a run starts and ends, for its watches and for its line. */
function bordersOf(run: Run) {
  return {
    "--start": `${String(100 * acrossRow(run.start, props.length))}%`,
    "--end": `${String(100 * acrossRow(run.end, props.length))}%`,
  };
}

// The centres of the American flag's stars, in the watch's drawing units: its
// staggered rows. Eight stars and seven stripes: at this size, all of them
// would be a blur.
const STARS = [
  [43.5, 77.5],
  [37.75, 86.5],
  [26.25, 86.5],
  [43.5, 95.5],
  [32, 95.5],
  [20.5, 95.5],
  [37.75, 104.5],
  [26.25, 104.5],
] as const;
</script>

<template>
  <div class="watch-row">
    <div class="row-counts">
      <p
        v-for="(step, index) in steps"
        :key="index"
        :class="{ shown: index === shownStep }"
      >
        {{ step.of }}
      </p>
    </div>
    <div class="row-watches">
      <!-- For each maker, the whole row with its flag, cut to its run. -->
      <svg
        v-for="run in runs"
        :key="run.maker.name"
        class="row-flagged"
        :class="run.maker.flag"
        :style="bordersOf(run)"
        :viewBox="`${DRAWING.left} 0 ${DRAWING.width * length} ${DRAWING.height}`"
      >
        <!-- The strap, the crown and the case, and the dial. Each stripe is a
             band of the dial's circle, so that it needs no clip path. The
             white stops just inside the stripes, and the canton runs over the
             case, so that no white line shows round either. -->
        <g
          v-for="place in length"
          :key="place"
          :transform="`translate(${(place - 1) * DRAWING.width} 0)`"
        >
          <path
            class="row-solid"
            d="M28,66 L33,10 Q33.5,4 39,4 H61 Q66.5,4 67,10 L72,66 Z M28,144 L33,198 Q34,206 42,206 H58 Q66,206 67,198 L72,144 Z"
          />
          <rect class="row-solid" x="92" y="97" width="12" height="16" rx="3" />
          <circle class="row-solid" cx="50" cy="105" r="46" />
          <g v-if="run.maker.flag === 'usa'">
            <circle class="flag-white" cx="50" cy="105" r="36.6" />
            <path
              class="flag-stripes"
              d="M50,68 A37,37 0 0 1 75.9,78.6 H50 Z M50,89.1 H83.4 A37,37 0 0 1 86.6,99.7 H50 Z M13.4,110.3 H86.6 A37,37 0 0 1 83.4,120.9 H16.6 A37,37 0 0 1 13.4,110.3 Z M24.1,131.4 H75.9 A37,37 0 0 1 24.1,131.4 Z"
            />
            <path
              class="flag-canton"
              d="M50,66 V110.3 H11.4 A39,39 0 0 1 50,66 Z"
            />
            <path
              v-for="[x, y] in STARS"
              :key="`${x},${y}`"
              class="flag-white"
              :transform="`translate(${x} ${y})`"
              d="M0,-5 L1.2,-1.6 L4.8,-1.5 L1.9,0.6 L2.9,4 L0,2 L-2.9,4 L-1.9,0.6 L-4.8,-1.5 L-1.2,-1.6 Z"
            />
          </g>
          <!-- The cross has the flag's own proportions: each arm is a sixth
             longer than it is wide. -->
          <g v-else-if="run.maker.flag === 'switzerland'">
            <circle class="flag-rim" cx="50" cy="105" r="38" />
            <path
              class="flag-white"
              d="M42.5,80 h15 v17.5 h17.5 v15 h-17.5 v17.5 h-15 v-17.5 h-17.5 v-15 h17.5 Z"
            />
          </g>
          <!-- The hands are at 4 o'clock: at 10:10 they look like a check mark. -->
          <g v-else>
            <circle class="plain-dial" cx="50" cy="105" r="37" />
            <path class="row-hand" d="M50,80 V105 L66,114" />
          </g>
        </g>
      </svg>
    </div>
    <div class="row-runs">
      <div
        v-for="run in runs"
        :key="run.maker.name"
        class="row-run"
        :class="[run.maker.flag, { empty: run.start === run.end }]"
        :style="bordersOf(run)"
      >
        {{ run.maker.name }}
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Its place and its width are the slide's to set. A flag keeps its own
   colours in every palette, as a logo does. */
.watch-row {
  --row-move: 0.8s; /* how long the borders between the makers move */
  --flag-white: #fff;
  --old-glory-blue: #0a3161;
  --old-glory-red: #b31942;
  --swiss-red: #da291c;
}

/* A watch, and its maker's line and name, have the flag's main colour. The
   strap is solid, as a chart's bar is, so that the watches can be counted from
   the back row. */
.usa {
  color: var(--old-glory-blue);
}
.switzerland {
  color: var(--swiss-red);
}
.none {
  color: var(--palette-muted);
}

/* What the row counts: the old words fade out, and then the new ones fade in
   (docs/slide-patterns.md, "Text fades") while the borders move. */
.row-counts {
  display: grid;
  justify-items: center;
}
.row-counts p {
  grid-area: 1 / 1;
  margin: 0;
  font-size: 35px;
  font-weight: 600;
  line-height: 1.25;
  white-space: nowrap;
  opacity: 0;
  transition: opacity var(--text-fade) ease-in-out;
}
.row-counts p.shown {
  opacity: 1;
  transition-delay: var(--text-fade);
}

.row-watches {
  display: grid;
  margin-top: 14px;
}
/* The makers' rows lie one on the other, and each shows only its run. No gap in
   a cut: the white of a flag would run into it, and hide the cut. Each run goes
   half a pixel under the next one. So no paper shows in a cut, and an empty run
   has a width: when a clip starts with no width, Chrome cuts the whole move to
   the area where it ends, and paper shows between two makers. */
.row-flagged {
  grid-area: 1 / 1;
  width: 100%;
  clip-path: inset(0 calc(100% - var(--end) - 0.5px) 0 var(--start));
  transition: clip-path var(--row-move) ease-in-out var(--text-fade);
}
.row-solid {
  fill: currentColor;
}
.flag-white {
  fill: var(--flag-white);
}
.flag-stripes {
  fill: var(--old-glory-red);
}
.flag-canton {
  fill: var(--old-glory-blue);
}
.flag-rim {
  fill: var(--swiss-red);
  stroke: var(--flag-white);
  stroke-width: 3;
}
.plain-dial {
  fill: var(--palette-background);
}
.row-hand {
  fill: none;
  stroke: var(--palette-muted);
  stroke-width: 5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

/* A line under each maker's watches, and its name under the line. */
.row-runs {
  position: relative;
  height: 44px;
  margin-top: 10px;
}
.row-run {
  position: absolute;
  top: 0;
  left: calc(var(--start) + 10px);
  width: calc(var(--end) - var(--start) - 20px);
  /* A name that is wider than its line stays centred on it. */
  display: flex;
  justify-content: center;
  padding-top: 5px;
  border-top: 4px solid currentColor;
  font-size: 26px;
  font-weight: 600;
  line-height: 1.25;
  white-space: nowrap;
  transition:
    left var(--row-move) ease-in-out var(--text-fade),
    width var(--row-move) ease-in-out var(--text-fade),
    opacity var(--text-fade) ease-in-out
      calc(var(--text-fade) + var(--row-move));
}
/* A name fades in when the borders have stopped, and fades out before they
   move: while they move, it can be on the next name. */
.row-run.empty {
  opacity: 0;
  transition-delay: var(--text-fade), var(--text-fade), 0s;
}
</style>
