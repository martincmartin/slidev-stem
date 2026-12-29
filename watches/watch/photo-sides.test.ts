import assert from "node:assert/strict";
import { test } from "node:test";
import {
  fitsAspect,
  movesAt,
  photosOf,
  poseAt,
  yearAt,
  yearsOf,
  type SidePhoto,
  type SideStep,
} from "./photo-sides.ts";

function photo(name: string, year: string): SidePhoto {
  return {
    file: `${name}.jpg`,
    name,
    alt: name,
    credit: name,
    year,
    aspect: 1,
  };
}

const old = photo("old", "1920s");
const left = photo("left", "1985");
const right = photo("right", "1985");
const steps: readonly SideStep[] = [
  {},
  { full: old },
  { left, right: old },
  { left, right },
];

test("each photo once, in the order that they first show", () => {
  assert.deepEqual(photosOf(steps), [old, left, right]);
});

test("a photo that comes back is an error", () => {
  assert.throws(
    () => photosOf([{ full: old }, { left }, { left: old }]),
    /old shows twice/,
  );
});

test("a watch that comes back is a photo of its own, with its own year", () => {
  const again = { ...old, year: "2026" };
  const comeback = [{ full: old }, { left }, { full: again }];
  assert.deepEqual(photosOf(comeback), [old, left, again]);
  assert.equal(yearAt(comeback, 2), "2026");
});

test("a photo waits, hidden, at the place where it shows first", () => {
  assert.deepEqual(poseAt(steps, old, 0), { place: "full", shown: false });
  assert.deepEqual(poseAt(steps, right, 2), { place: "right", shown: false });
});

test("a photo that has gone stays hidden at its last place", () => {
  assert.deepEqual(poseAt(steps, old, 3), { place: "right", shown: false });
});

test("the year is that of the photo that arrived last", () => {
  assert.deepEqual(
    steps.map((_, click) => yearAt(steps, click)),
    [undefined, "1920s", "1985", "1985"],
  );
  assert.deepEqual(yearsOf(steps), ["1920s", "1985"]);
});

test("photos that arrive together with different years are an error", () => {
  const other = photo("other", "2003");
  assert.throws(
    () => yearAt([{}, { left, right: other }], 1),
    /different years/,
  );
});

test("a click moves when a photo that shows changes its place", () => {
  assert.deepEqual(
    steps.map((_, click) => movesAt(steps, click)),
    [false, false, true, false],
  );
});

test("the aspect check allows a rounded ratio, and no more", () => {
  const wide = { ...old, aspect: 1.33 };
  assert.equal(fitsAspect(wide, 1588, 1192), true);
  assert.equal(fitsAspect(wide, 1000, 1000), false);
});

test("a zoom below 1 or a focus outside the picture is an error", () => {
  assert.throws(
    () => photosOf([{ full: { ...old, zoom: 0.5 } }]),
    /zoom must be 1 or more/,
  );
  assert.throws(
    () => photosOf([{ full: { ...old, focus: { x: 0.5, y: 1.2 } } }]),
    /focus must be inside the picture/,
  );
});

test("a cutout is drawn whole: no crop, and a height of the slide's", () => {
  assert.throws(
    () => photosOf([{ full: { ...old, cutout: { height: 0.8 }, zoom: 2 } }]),
    /a cutout has no covers, zoom or focus/,
  );
  assert.throws(
    () => photosOf([{ full: { ...old, cutout: { height: 1.5 } } }]),
    /a cutout's height must be 0 to 1/,
  );
});
