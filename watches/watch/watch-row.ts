// A share, as a row of watches with their makers' flags
// (components/WatchRow.vue; docs/slide-patterns.md, "A share as a row of
// watches"). The makers stand in one order at every step, so from one step to
// the next only the borders between them move along the row. A border inside a
// watch cuts it: each side has its own maker's flag.

/** The flag on a watch's dial. "none" is a plain dial: several countries. */
export type Flag = "usa" | "switzerland" | "none";

/** Who made the watches. */
export interface Maker {
  readonly name: string;
  readonly flag: Flag;
}

/** What the row counts at one click. */
export interface RowStep {
  /** All the watches that the row stands for: the share's denominator. */
  readonly of: string;
  /** Each maker's share of them, in percent, in the makers' order. */
  readonly shares: readonly number[];
}

/** A maker's part of the row, between two borders. A border is a number of
 *  watches from the row's left end: 2.4 is four tenths across the third watch.
 *  A maker with no share keeps an empty run, where its watches would come in. */
export interface Run {
  readonly maker: Maker;
  readonly start: number;
  readonly end: number;
}

/** Each maker's run at a step, in a row of `length` watches. The borders are
 *  to a tenth of a watch: the shares are no more exact than that, and a thinner
 *  slice of a watch looks like a mistake in the drawing. */
export function runsOf(
  makers: readonly Maker[],
  step: RowStep,
  length: number,
): Run[] {
  const total = step.shares.reduce((sum, share) => sum + share, 0);
  if (
    step.shares.length !== makers.length ||
    step.shares.some((share) => share < 0) ||
    Math.abs(total - 100) > 1e-9
  ) {
    throw new Error(
      `WatchRow: "${step.of}" needs a share for each of ${String(makers.length)} makers, 100 in all`,
    );
  }
  let percent = 0;
  let start = 0;
  return makers.map((maker, index) => {
    percent += step.shares[index] ?? 0;
    const end = Math.round((percent / 10) * length) / 10;
    const run = { maker, start, end };
    start = end;
    return run;
  });
}

/** A watch in its place in the row, in the units of its drawing
 *  (components/WatchRow.vue). The place starts at `left`, and a cut is between
 *  `cutFrom` and `cutTo`. Not an oversight: these are not the watch's edges, 4
 *  and 96. The strap is narrower than the case, so a cut 40% of the way across
 *  the case leaves only 33% of the watch's area on its left. Between these two,
 *  each part of the way has that part of the area, to 2.3% of a watch. */
export const DRAWING = {
  left: -20.5,
  width: 147,
  height: 210,
  cutFrom: 21,
  cutTo: 80,
} as const;

/** How far across a row of `length` watches a border is, from 0 to 1. A border
 *  between two watches is midway between them; a border inside a watch leaves
 *  that part of the watch's area on its left. */
export function acrossRow(border: number, length: number): number {
  const { left, width, cutFrom, cutTo } = DRAWING;
  const watch = Math.floor(border);
  const part = border - watch;
  const inPlace =
    part === 0 ? 0 : (cutFrom + part * (cutTo - cutFrom) - left) / width;
  return (watch + inPlace) / length;
}
