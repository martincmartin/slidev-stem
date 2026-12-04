import assert from "node:assert/strict";
import { test } from "node:test";
import { INKS } from "../webgl/scene.ts";
import {
  INK_VARIABLES,
  PAPER_VARIABLE,
  declaredRoles,
  readPalette,
  readVariables,
  slideClasses,
  srgbHex,
} from "./palette.ts";

const MUTED_WASH = "color-mix(in srgb, #736a60 18%, #faf7f0)";
const THEME = new Map([
  ["--palette-background", " #faf7f0"],
  ["--palette-subject", "#143c6b"],
  ["--palette-subject-wash", "#d3dce3"],
  ["--palette-muted", "#736a60"],
  ["--palette-muted-wash", MUTED_WASH],
  ["--palette-ink", "#2a2520"],
  ["--palette-second", "#9a6238"],
  ["--palette-second-wash", "#e6d8ca"],
  ["--palette-water-wash", "#7087a0"],
  ["--palette-jewel", "#5d1429"],
  ["--palette-jewel-wash", "#d5bbbe"],
]);

const variables = (values: ReadonlyMap<string, string>) => ({
  getPropertyValue: (name: string) => values.get(name) ?? "",
});

/** What a browser would give: here only the one recipe needs working out. */
const toHex = (value: string): string =>
  value === MUTED_WASH ? "#e2ded6" : value;

test("computed sRGB colours preserve bytes and round recipes", () => {
  assert.equal(srgbHex("color(srgb 0.078431 0.235294 0.419608)"), "#143c6b");
  assert.equal(srgbHex("color(srgb 0.885098 0.869098 0.839529)"), "#e2ded6");
  assert.equal(srgbHex("color(srgb -0.1 0.5 1.2 / 1)"), "#0080ff");
  assert.equal(srgbHex("color(srgb 1e-2 0 1)"), "#0300ff");
});

test("computed sRGB colours reject transparency and invalid channels", () => {
  assert.throws(() => srgbHex("color(srgb 1 0 0 / 0.5)"), /opaque/);
  for (const value of [
    "rgb(1, 2, 3)",
    "color(srgb 0 1)",
    "color(srgb none 0 1)",
    "color(srgb 0 1 Infinity)",
  ]) {
    assert.throws(() => srgbHex(value), /invalid sRGB/);
  }
});

test("every ink has its own theme variable", () => {
  const names = Object.values(INKS).map((ink) => ink.name);
  assert.deepEqual(Object.keys(INK_VARIABLES).sort(), [...names].sort());
  assert.equal(new Set(Object.values(INK_VARIABLES)).size, names.length);
});

test("readPalette gives each ink the colour of its variable", () => {
  assert.deepEqual(readPalette(variables(THEME), toHex), {
    paper: "#faf7f0",
    subject: "#143c6b",
    subjectWash: "#d3dce3",
    muted: "#736a60",
    mutedWash: "#e2ded6",
    ink: "#2a2520",
    second: "#9a6238",
    secondWash: "#e6d8ca",
    waterWash: "#7087a0",
    jewel: "#5d1429",
    jewelWash: "#d5bbbe",
  });
});

test("readPalette names a variable that the theme does not set", () => {
  for (const name of [PAPER_VARIABLE, ...Object.values(INK_VARIABLES)]) {
    const partial = new Map(THEME);
    partial.delete(name);
    assert.throws(
      () => readPalette(variables(partial), toHex),
      new RegExp(name),
      name,
    );
  }
});

test("readVariables gives each of the theme's variables, and no other", () => {
  const style = new Map([...THEME, ["color", "red"], ["--other", "1px"]]);
  const names = [...style.keys(), "--palette-unset"];
  assert.deepEqual(readVariables(variables(style), names), {
    ...Object.fromEntries(THEME),
    "--palette-background": "#faf7f0",
  });
});

test("readVariables throws if the sheets give no paper", () => {
  assert.throws(
    () => readVariables(variables(THEME), ["--palette-ink"]),
    new RegExp(PAPER_VARIABLE),
  );
});

test("declaredRoles finds the theme's variables in rules, groups and imports", () => {
  const unreadable = {
    get cssRules(): never {
      throw new Error("another origin");
    },
  };
  const sheets = [
    {
      cssRules: [
        { cssText: "", style: ["--palette-background", "color"] },
        {
          cssText: "",
          cssRules: [{ cssText: "", style: ["--palette-ink", "--other"] }],
        },
        {
          cssText: "",
          styleSheet: {
            cssRules: [{ cssText: "", style: ["--palette-muted"] }],
          },
        },
        { cssText: "", styleSheet: null },
      ],
    },
    unreadable,
  ];
  assert.deepEqual(
    [...declaredRoles(sheets)],
    ["--palette-background", "--palette-ink", "--palette-muted"],
  );
});

test("slideClasses reads a string or a list of classes", () => {
  assert.deepEqual(slideClasses(undefined), []);
  assert.deepEqual(slideClasses("  wide  palette-campfire "), [
    "wide",
    "palette-campfire",
  ]);
  assert.deepEqual(slideClasses(["wide", "palette-x tall"]), [
    "wide",
    "palette-x",
    "tall",
  ]);
  assert.throws(() => slideClasses({ wide: true }), /string/);
  assert.throws(() => slideClasses([1]), /string/);
});
