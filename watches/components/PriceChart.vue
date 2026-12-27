<script setup lang="ts">
// Prices over the years, with a scale that follows the falling price
// (docs/slide-patterns.md, "A price that falls"; the logic is in
// watch/price-chart.ts). The slide gives the lines, the plot's place, and the
// chart's year at each click. A click to the next year is a story animation:
// the year moves there, and the lines and the scale with it. A step back cuts
// to the earlier click's year: played backward, the prices would rise
// (docs/navigation.md; docs/slide-patterns.md, "A price that falls"). Any other
// change, a click during a move, a printed page or a preview, shows the
// click's year at once.
//
// The handout's text export leaves out the scales' numbers (`data-scale`;
// docs/handout.md, "Export the text").
//
// At a click with a bar set (`clickBars`), the price lines dim behind it, and
// their words and price scale fade out; the bars and their own scale fade in
// when the old words are gone (docs/slide-patterns.md, "Text fades").
import { useNav, useSlideContext } from "@slidev/client";
import { computed, onBeforeUnmount, ref, useId, watch } from "vue";
import {
  checkedBars,
  countLabel,
  eased,
  labelTop,
  priceAt,
  priceLabel,
  samples,
  shownYears,
  tickLabel,
  ticks,
  topAt,
  type BarSet,
  type PriceLine,
  type PriceScale,
} from "../watch/price-chart.ts";

const props = defineProps<{
  lines: readonly PriceLine[];
  scale: PriceScale;
  /** The plot's place on the slide, in px. */
  plot: { left: number; top: number; width: number; height: number };
  /** The years at the plot's left and right edges. */
  years: { from: number; to: number };
  /** The year to label on the axis. */
  yearTicks: readonly number[];
  /** The chart's year at each click, from click 0. */
  clickYears: readonly number[];
  /** How long a move takes for each year that it covers. */
  secondsAYear: number;
  /** The bar set shown at each click, from click 0, or null for the prices
   *  alone. As long as `clickYears`. */
  clickBars: readonly (BarSet | null)[];
}>();

if (props.clickBars.length !== props.clickYears.length) {
  throw new Error("PriceChart: clickBars and clickYears differ in length");
}
/** Each bar set once, in the order of its first click. */
const barSets = [
  ...new Set(props.clickBars.flatMap((set) => (set ? [checkedBars(set)] : []))),
];

function yearOf(clicks: number): number {
  const year = props.clickYears[clicks];
  if (year === undefined) {
    throw new Error(`PriceChart: no year for click ${String(clicks)}`);
  }
  return year;
}

const { $clicks, $renderContext } = useSlideContext();
const { isPrintMode } = useNav();
const animates = computed(
  () =>
    !isPrintMode.value &&
    ($renderContext.value === "slide" || $renderContext.value === "presenter"),
);

const year = ref(yearOf($clicks.value));
let shownClicks = $clicks.value;
let frame: number | undefined;

function stop(): void {
  if (frame !== undefined) cancelAnimationFrame(frame);
  frame = undefined;
}

watch($clicks, (to) => {
  const step =
    to - shownClicks === 1 &&
    frame === undefined &&
    animates.value &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches;
  shownClicks = to;
  stop();
  const end = yearOf(to);
  if (!step) {
    year.value = end;
    return;
  }
  const start = year.value;
  const duration = Math.abs(end - start) * props.secondsAYear * 1000;
  const started = performance.now();
  const move = (now: number): void => {
    const share = duration > 0 ? (now - started) / duration : 1;
    year.value = start + (end - start) * eased(share);
    frame = share < 1 ? requestAnimationFrame(move) : undefined;
  };
  frame = requestAnimationFrame(move);
});
onBeforeUnmount(stop);

const top = computed(() => topAt(props.scale, year.value));

function xOf(at: number): number {
  const { from, to } = props.years;
  return props.plot.left + ((at - from) / (to - from)) * props.plot.width;
}
function yOf(price: number): number {
  const { top: plotTop, height } = props.plot;
  return plotTop + height - (price / top.value) * height;
}

/** Sampled often enough that a curve between two points looks smooth. */
const SAMPLE_YEARS = 0.05;

const drawn = computed(() =>
  props.lines.flatMap((line) => {
    const years = shownYears(line, year.value);
    if (!years) return [];
    const path = samples(line, years.from, years.to, SAMPLE_YEARS)
      .map(
        ([at, price], index) =>
          `${index === 0 ? "M" : "L"}${xOf(at).toFixed(1)},${yOf(price).toFixed(1)}`,
      )
      .join("");
    const dots = line.points
      .filter((point) => point.year <= years.to)
      .map((point) => ({ x: xOf(point.year), y: yOf(point.price) }));
    const price = priceAt(line, years.to);
    const head = { x: xOf(years.to), y: yOf(price), price };
    return [{ line, path, dots, head }];
  }),
);

/** Each line's name and price ride to the right of its head, so that no
 *  line runs under them: the plot leaves room for them at its right. A name
 *  can have a line break ("\n"). The label of the line with the highest price
 *  is over its head, and the others are under theirs (`labelTop`): where two
 *  lines cross, their labels swap sides, which shows the moment one becomes
 *  the cheaper. The sizes, in px, are the CSS's too. */
const NAME_SIZE = 22;
const PRICE_SIZE = 26;
const LABEL_INNER_GAP = 4;
/** The gap between a label and its head, in px. */
const LABEL_GAP = 8;
const labels = computed(() => {
  const shown = drawn.value.filter(({ head }) => head.y >= props.plot.top);
  const dearest = shown.reduce<(typeof shown)[number] | undefined>(
    (best, item) =>
      best === undefined || item.head.price > best.head.price ? item : best,
    undefined,
  );
  return shown.map((item) => {
    const height =
      NAME_SIZE * item.line.name.split("\n").length +
      LABEL_INNER_GAP +
      PRICE_SIZE;
    return {
      line: item.line,
      x: item.head.x,
      top: labelTop(
        item === dearest,
        item.head.y,
        props.plot.top + props.plot.height,
        height,
        LABEL_GAP,
      ),
      price: priceLabel(item.head.price),
    };
  });
});

const tickMarks = computed(() =>
  ticks(top.value, props.plot.height).map((tick) => ({
    ...tick,
    y: props.plot.top + props.plot.height - tick.height,
    text: tickLabel(tick.price),
  })),
);

/** The bar set of the current click, or null. */
const shownBars = computed(() => props.clickBars[$clicks.value] ?? null);

const drawnBars = barSets.map((set) => {
  const yOfValue = (value: number): number =>
    props.plot.top + props.plot.height - (value / set.top) * props.plot.height;
  return {
    set,
    bars: set.bars.map((bar) => ({
      x: xOf(bar.year),
      y: yOfValue(bar.value),
      text: countLabel(bar.value),
    })),
    ticks: set.ticks.map((value) => ({
      value,
      y: yOfValue(value),
      text: countLabel(value),
    })),
  };
});
/** A bar's width, in px. */
const BAR_WIDTH = 56;

/** What the vertical scale counts sits over the axis's top, flat, with its
 *  right edge on the axis: so it stays to the left of a line's label at the
 *  plot's left edge. */
const axisLabelPlace = computed(() => ({
  right: `${String(980 - props.plot.left)}px`,
  bottom: `${String(552 - props.plot.top + 10)}px`,
}));

const clipId = `price-chart-${useId()}`;
const bottom = computed(() => props.plot.top + props.plot.height);
const right = computed(() => props.plot.left + props.plot.width);
</script>

<template>
  <div class="price-chart">
    <svg class="price-lines" width="980" height="552" viewBox="0 0 980 552">
      <defs>
        <clipPath :id="clipId">
          <rect
            :x="plot.left - 10"
            :y="plot.top"
            :width="plot.width + 20"
            :height="plot.height + 10"
          />
        </clipPath>
      </defs>
      <path class="axis" :d="`M${plot.left},${plot.top}V${bottom}H${right}`" />
      <g class="price-layer" :class="{ shown: !shownBars }">
        <path
          v-for="tick in tickMarks"
          :key="tick.price"
          class="axis"
          :d="`M${plot.left - 8},${tick.y}h8`"
          :style="{ opacity: tick.opacity }"
        />
      </g>
      <path
        v-for="at in yearTicks"
        :key="at"
        class="axis"
        :d="`M${xOf(at)},${bottom}v8`"
      />
      <g
        class="price-plot"
        :class="{ dimmed: shownBars }"
        :clip-path="`url(#${clipId})`"
      >
        <template v-for="{ line, path, dots, head } in drawn" :key="line.name">
          <path class="price-line" :class="line.role" :d="path" />
          <circle
            v-for="dot in dots"
            :key="dot.x"
            class="price-dot"
            :class="line.role"
            :cx="dot.x"
            :cy="dot.y"
            r="5"
          />
          <circle
            class="price-dot"
            :class="line.role"
            :cx="head.x"
            :cy="head.y"
            r="7"
          />
        </template>
      </g>
      <g
        v-for="(layer, index) in drawnBars"
        :key="index"
        class="bar-layer"
        :class="[layer.set.role, { shown: shownBars === layer.set }]"
      >
        <path
          v-for="tick in layer.ticks"
          :key="tick.value"
          class="axis"
          :d="`M${plot.left - 8},${tick.y}h8`"
        />
        <rect
          v-for="bar in layer.bars"
          :key="bar.x"
          class="bar"
          :x="bar.x - BAR_WIDTH / 2"
          :y="bar.y"
          :width="BAR_WIDTH"
          :height="bottom - bar.y"
        />
      </g>
    </svg>
    <div
      v-for="at in yearTicks"
      :key="at"
      class="price-year"
      :style="{ left: `${xOf(at)}px`, top: `${bottom + 12}px` }"
    >
      {{ at }}
    </div>
    <div class="price-layer" :class="{ shown: !shownBars }">
      <div
        v-for="tick in tickMarks"
        :key="tick.price"
        class="price-tick"
        data-scale
        :style="{
          right: `${980 - plot.left + 14}px`,
          top: `${tick.y}px`,
          opacity: tick.opacity,
        }"
      >
        {{ tick.text }}
      </div>
      <div
        class="price-tick"
        data-scale
        :style="{ right: `${980 - plot.left + 14}px`, top: `${bottom}px` }"
      >
        $0
      </div>
      <div class="axis-label" :style="axisLabelPlace">{{ scale.label }}</div>
      <div
        v-for="label in labels"
        :key="label.line.name"
        class="price-label"
        :class="label.line.role"
        :style="{
          left: `${label.x}px`,
          top: `${label.top}px`,
          '--name-size': `${NAME_SIZE}px`,
          '--price-size': `${PRICE_SIZE}px`,
          '--inner-gap': `${LABEL_INNER_GAP}px`,
        }"
      >
        <span class="price-name">{{ label.line.name }}</span>
        <span class="price-readout">{{ label.price }}</span>
      </div>
    </div>
    <div
      v-for="(layer, index) in drawnBars"
      :key="index"
      class="bar-layer"
      :class="[layer.set.role, { shown: shownBars === layer.set }]"
    >
      <div
        v-for="tick in layer.ticks"
        :key="tick.value"
        class="price-tick"
        data-scale
        :style="{ right: `${980 - plot.left + 14}px`, top: `${tick.y}px` }"
      >
        {{ tick.text }}
      </div>
      <div
        class="price-tick"
        data-scale
        :style="{ right: `${980 - plot.left + 14}px`, top: `${bottom}px` }"
      >
        0
      </div>
      <div class="axis-label" :style="axisLabelPlace">
        {{ layer.set.label }}
      </div>
      <div
        v-for="bar in layer.bars"
        :key="bar.x"
        class="bar-value"
        :style="{ left: `${bar.x}px`, top: `${bar.y}px` }"
      >
        {{ bar.text }}
      </div>
    </div>
  </div>
</template>

<style scoped>
.price-chart {
  position: absolute;
  inset: 0;
  pointer-events: none;
}
.price-lines {
  position: absolute;
  left: 0;
  top: 0;
  overflow: visible;
}
.axis {
  fill: none;
  stroke: var(--palette-muted);
  stroke-width: 2;
}
/* The layers that a bar set swaps (docs/slide-patterns.md, "Text fades"): a
   layer that leaves fades out at once; one that arrives waits for it. The
   price lines dim, and stay behind the bars. */
.price-layer,
.bar-layer,
.price-plot {
  transition: opacity var(--text-fade) ease-in-out;
}
.price-layer,
.bar-layer {
  opacity: 0;
}
.price-layer.shown,
.bar-layer.shown {
  opacity: 1;
  transition-delay: var(--text-fade);
}
.price-plot.dimmed {
  opacity: 0.25;
}
.price-plot:not(.dimmed) {
  transition-delay: var(--text-fade);
}
.bar-layer.second .bar {
  fill: var(--palette-second);
}
.bar-layer.accent .bar {
  fill: var(--palette-accent);
}
.bar-layer.ink .bar {
  fill: var(--palette-ink);
}
.bar-layer.muted .bar {
  fill: var(--palette-muted);
}
.bar-layer.second {
  color: var(--palette-second);
}
.bar-layer.accent {
  color: var(--palette-accent);
}
.bar-layer.ink {
  color: var(--palette-ink);
}
.bar-layer.muted {
  color: var(--palette-muted);
}
.bar-value {
  font-size: 26px;
  transform: translate(-50%, calc(-100% - 8px));
}
.price-line {
  fill: none;
  stroke-width: 4;
  stroke-linejoin: round;
  stroke-linecap: round;
}
.price-line.accent {
  stroke: var(--palette-accent);
}
.price-line.ink {
  stroke: var(--palette-ink);
}
.price-line.muted {
  stroke: var(--palette-muted);
}
.price-line.second {
  stroke: var(--palette-second);
}
.price-dot.accent {
  fill: var(--palette-accent);
}
.price-dot.ink {
  fill: var(--palette-ink);
}
.price-dot.muted {
  fill: var(--palette-muted);
}
.price-dot.second {
  fill: var(--palette-second);
}

/* The words: the house's body font, with the paper's outline where a line
   runs under them. */
.price-tick,
.price-year,
.price-label,
.bar-value {
  position: absolute;
  font-weight: 600;
  line-height: 1;
  white-space: nowrap;
  -webkit-text-stroke: 6px var(--palette-background);
  paint-order: stroke fill;
}
.price-tick,
.price-year {
  font-size: 20px;
  color: var(--palette-muted);
}
/* A word on each line ("2026" over "dollars"), right-aligned with the axis. */
.axis-label {
  position: absolute;
  width: min-content;
  font-size: 20px;
  font-weight: 600;
  line-height: 1.1;
  text-align: right;
  color: var(--palette-muted);
}
.price-tick {
  transform: translateY(-50%);
}
.price-year {
  transform: translateX(-50%);
}
/* The label is to the right of its head, its name over its price; the
   sizes come from the script (NAME_SIZE and the others). */
.price-label {
  display: flex;
  flex-direction: column;
  gap: var(--inner-gap);
  transform: translateX(12px);
}
.price-name {
  font-size: var(--name-size);
  white-space: pre;
}
.price-readout {
  font-size: var(--price-size);
}
.accent {
  color: var(--palette-accent);
}
.ink {
  color: var(--palette-ink);
}
.muted {
  color: var(--palette-muted);
}
.second {
  color: var(--palette-second);
}
</style>
