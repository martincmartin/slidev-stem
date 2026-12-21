import assert from "node:assert/strict";
import { test } from "node:test";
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
  type PriceLine,
} from "./price-chart.ts";

const quartz: PriceLine = {
  name: "Quartz",
  role: "accent",
  points: [
    { year: 1970, price: 10000 },
    { year: 1972, price: 100 },
  ],
};
const dear: PriceLine = {
  name: "Dear",
  role: "ink",
  points: [
    { year: 1970, price: 10000 },
    { year: 1980, price: 1000 },
  ],
};
const scale = {
  follows: quartz,
  highest: 12000,
  lowest: 300,
  label: "2026 dollars",
};

test("between two points, the price falls by the same share each year", () => {
  assert.equal(priceAt(quartz, 1971), 1000);
  assert.ok(Math.abs(priceAt(quartz, 1970.5) - 10000 / 10 ** 0.5) < 1e-6);
});

test("outside its years, a line keeps its end's price", () => {
  assert.equal(priceAt(quartz, 1960), 10000);
  assert.equal(priceAt(quartz, 1990), 100);
});

test("a line's years must go up, and its prices be above 0", () => {
  const backwards = { ...quartz, points: [...quartz.points].reverse() };
  assert.throws(() => priceAt(backwards, 1971), /years must go up/);
  const free = { ...quartz, points: [{ year: 1970, price: 0 }] };
  assert.throws(() => priceAt(free, 1971), /above 0/);
});

test("the top stays at its highest until the price falls to half of it", () => {
  assert.equal(topAt(scale, 1970), 12000);
  assert.equal(topAt(scale, 1971), 2000);
});

test("the top follows the scale's own line", () => {
  assert.equal(topAt({ ...scale, follows: dear }, 1980), 2000);
});

test("the top stops at its lowest", () => {
  assert.equal(topAt(scale, 1972), 300);
  assert.equal(topAt(scale, 1990), 300);
});

test("a line shows up to the chart's year", () => {
  assert.deepEqual(shownYears(dear, 1975), { from: 1970, to: 1975 });
  assert.deepEqual(shownYears(quartz, 1975), { from: 1970, to: 1972 });
  assert.equal(
    shownYears({ ...quartz, points: [{ year: 1973, price: 5 }] }, 1971),
    undefined,
  );
});

test("samples keep the line's own points", () => {
  const years = samples(dear, 1970, 1975, 2).map(([year]) => year);
  assert.deepEqual(years, [1970, 1972, 1974, 1975]);
  const corner = samples(quartz, 1970, 1975, 2).map(([year]) => year);
  assert.ok(corner.includes(1972));
});

test("ticks fade in clear of the bottom, and out at the top", () => {
  const shown = ticks(12000, 370);
  assert.deepEqual(
    shown.map((tick) => tick.price),
    [1000, 2000, 5000, 10000],
  );
  assert.ok((shown[0]?.opacity ?? 1) < 1);
  assert.equal(shown[1]?.opacity, 1);
  assert.ok(ticks(10000, 370).every((tick) => tick.price !== 10000));
});

test("labels", () => {
  assert.equal(tickLabel(2000), "$2k");
  assert.equal(tickLabel(500), "$500");
  assert.equal(priceLabel(11437), "$11,400");
  assert.equal(priceLabel(55.4), "$55");
});

test("a move eases in and out", () => {
  assert.equal(eased(0), 0);
  assert.equal(eased(0.5), 0.5);
  assert.equal(eased(1), 1);
  assert.equal(eased(2), 1);
});

test("a bar set's bars and ticks must be on its scale", () => {
  const set = {
    bars: [{ year: 1970, value: 1600 }],
    role: "second" as const,
    top: 1800,
    ticks: [500, 1000, 1500],
    label: "Swiss companies",
  };
  assert.equal(checkedBars(set), set);
  assert.throws(
    () => checkedBars({ ...set, bars: [{ year: 1970, value: 2000 }] }),
    /at most the top/,
  );
  assert.throws(() => checkedBars({ ...set, ticks: [0] }), /tick/);
  assert.throws(() => checkedBars({ ...set, bars: [] }), /needs a bar/);
  assert.equal(countLabel(90000), "90k");
  assert.equal(countLabel(1600), "1,600");
});

test("the dearest line's label is over its head", () => {
  assert.equal(labelTop(true, 300, 480, 52, 8), 240);
});

test("another label is under its head, but stays inside the plot", () => {
  // Its head near the plot's bottom (480): the label waits over the bottom.
  assert.equal(labelTop(false, 478, 480, 74, 8), 398);
  // Its head climbs past the label: the label hangs from it.
  assert.equal(labelTop(false, 300, 480, 74, 8), 308);
});
