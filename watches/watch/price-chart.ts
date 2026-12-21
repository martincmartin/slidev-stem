// A chart of prices over the years, whose scale follows the falling price
// (docs/slide-patterns.md, "A price that falls"). The chart's year moves at
// each click, and each line is drawn up to it. The scale is linear, from $0 at
// the bottom. Its top starts at `highest`; once the price of the line that it
// follows falls to half of that, the top is twice that price, so the price
// stays at half the height and the rest of the chart grows; the top stops at
// `lowest`.

export interface PricePoint {
  readonly year: number;
  /** In the chart's dollars (2026's). */
  readonly price: number;
}

export type LineRole = "accent" | "ink" | "muted" | "second";

export interface PriceLine {
  /** Its label's name, beside its head; "\n" breaks it onto two lines. */
  readonly name: string;
  /** From the earliest year: between two points, the price falls by the same
   *  share each year. */
  readonly points: readonly PricePoint[];
  readonly role: LineRole;
}

export interface PriceScale {
  /** The line whose price the top follows: one of the chart's lines. */
  readonly follows: PriceLine;
  /** The scale's top at the first year. */
  readonly highest: number;
  /** The scale's top never goes below this. */
  readonly lowest: number;
  /** What the scale counts, over the top of the vertical axis. */
  readonly label: string;
}

function checked(line: PriceLine): readonly PricePoint[] {
  const { points } = line;
  if (points.length === 0) throw new Error(`${line.name}: no points`);
  points.forEach((point, index) => {
    if (!(point.price > 0)) {
      throw new Error(`${line.name}: a price must be above 0`);
    }
    const before = points[index - 1];
    if (before && !(point.year > before.year)) {
      throw new Error(`${line.name}: the years must go up`);
    }
  });
  return points;
}

function first(line: PriceLine): PricePoint {
  const [point] = checked(line);
  if (!point) throw new Error(`${line.name}: no points`);
  return point;
}

function last(line: PriceLine): PricePoint {
  const points = checked(line);
  const point = points[points.length - 1];
  if (!point) throw new Error(`${line.name}: no points`);
  return point;
}

/** The line's price in a year: the end's price outside its years. Between two
 *  points the price falls by the same share each year. */
export function priceAt(line: PriceLine, year: number): number {
  const points = checked(line);
  const start = first(line);
  if (year <= start.year) return start.price;
  for (let index = 1; index < points.length; index += 1) {
    const before = points[index - 1];
    const after = points[index];
    if (!before || !after) break;
    if (year <= after.year) {
      const share = (year - before.year) / (after.year - before.year);
      return before.price * (after.price / before.price) ** share;
    }
  }
  return last(line).price;
}

/** The price at the top of the scale in a year. */
export function topAt(scale: PriceScale, year: number): number {
  if (!(scale.lowest > 0 && scale.lowest < scale.highest)) {
    throw new Error(
      "the scale's lowest top must be above 0 and below its highest",
    );
  }
  const top = 2 * priceAt(scale.follows, year);
  return Math.min(scale.highest, Math.max(scale.lowest, top));
}

/** The years that a line shows when the chart is at `year`: up to the year.
 *  None before the line's first year. */
export function shownYears(
  line: PriceLine,
  year: number,
): { readonly from: number; readonly to: number } | undefined {
  const start = first(line).year;
  const to = Math.min(year, last(line).year);
  return to < start ? undefined : { from: start, to };
}

/** The line's points from `from` to `to` years, each `step` years and at each
 *  of its own points, as [year, price]. */
export function samples(
  line: PriceLine,
  from: number,
  to: number,
  step: number,
): [number, number][] {
  const years = new Set<number>([from, to]);
  for (let year = from; year < to; year += step) years.add(year);
  for (const point of checked(line)) {
    if (point.year > from && point.year < to) years.add(point.year);
  }
  return [...years]
    .sort((a, b) => a - b)
    .map((year) => [year, priceAt(line, year)]);
}

/** A tick on the scale: its price, and its height over the bottom, in px. */
export interface Tick {
  readonly price: number;
  readonly height: number;
  /** 0 to 1: a tick fades in as it rises clear of the bottom, and fades out
   *  at the top. */
  readonly opacity: number;
}

/** The prices that can have a tick: 1, 2 and 5 times a power of ten. */
const TICK_PRICES = [10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000, 20000];

/** A tick fades in from this height, in px, ... */
const TICK_FADE_FROM = 30;
/** ... to this. Between two ticks of 1, 2 and 5, the higher is at least twice
 *  as high, so ticks are at least TICK_FADE_FROM px apart. */
const TICK_FADE_TO = 50;
/** A tick fades out over this many px below the top. */
const TICK_FADE_TOP = 12;

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

/** The ticks on a scale whose top is `top`, on a plot `height` px tall. */
export function ticks(top: number, height: number): Tick[] {
  return TICK_PRICES.map((price) => {
    const at = (price / top) * height;
    const opacity = Math.min(
      clamp01((at - TICK_FADE_FROM) / (TICK_FADE_TO - TICK_FADE_FROM)),
      clamp01((height - at) / TICK_FADE_TOP),
    );
    return { price, height: at, opacity };
  }).filter((tick) => tick.opacity > 0);
}

/** A tick's label: $2k, $500. */
export function tickLabel(price: number): string {
  return price >= 1000 ? `$${String(price / 1000)}k` : `$${String(price)}`;
}

/** A price as the chart reads it out: to the $100 from $1,000 up, else to the
 *  dollar. */
export function priceLabel(price: number): string {
  const rounded =
    price >= 1000 ? Math.round(price / 100) * 100 : Math.round(price);
  return `$${rounded.toLocaleString("en-US")}`;
}

/** The share of a move's time that has passed, eased in and out. */
export function eased(share: number): number {
  const time = clamp01(share);
  return time < 0.5 ? 4 * time ** 3 : 1 - (-2 * time + 2) ** 3 / 2;
}

/** One bar of a bar chart drawn over the chart's years. */
export interface Bar {
  readonly year: number;
  readonly value: number;
}

/** A bar chart that replaces the price scale at a click, while the price
 *  lines dim behind it: its own vertical scale, from 0 to `top`, with a tick
 *  at each of `ticks`. */
export interface BarSet {
  readonly bars: readonly Bar[];
  readonly role: LineRole;
  readonly top: number;
  readonly ticks: readonly number[];
  /** What the scale counts, over the top of the vertical axis. */
  readonly label: string;
}

/** The bar set, after a check that each bar and tick is on its scale. */
export function checkedBars(set: BarSet): BarSet {
  if (set.bars.length === 0) throw new Error("a bar set needs a bar");
  const onScale = (value: number): boolean => value > 0 && value <= set.top;
  if (!set.bars.every((bar) => onScale(bar.value))) {
    throw new Error("a bar's value must be above 0 and at most the top");
  }
  if (!set.ticks.every(onScale)) {
    throw new Error("a tick must be above 0 and at most the top");
  }
  return set;
}

/** A count as a bar or a tick shows it: 1,600; from 10,000 in thousands,
 *  90k, as the price ticks do ($10k). "90,000" over the first year's bar is
 *  wider than the gap between the bar and the axis. */
export function countLabel(value: number): string {
  return value >= 10000
    ? `${String(Math.round(value / 1000))}k`
    : Math.round(value).toLocaleString("en-US");
}

/** A label's top, in px (y grows down). The label of the line with the
 *  highest price now is over its head by `gap`; every other label is under
 *  its head by `gap`, but no lower than `gap` over the plot's bottom
 *  (`plotBottom`). So
 *  two lines' labels point away from each other, and swap sides where the
 *  lines cross; and a label under a head near the bottom waits there until
 *  its head climbs past it. */
export function labelTop(
  over: boolean,
  headY: number,
  plotBottom: number,
  height: number,
  gap: number,
): number {
  return over
    ? headY - gap - height
    : Math.min(headY + gap, plotBottom - gap - height);
}
