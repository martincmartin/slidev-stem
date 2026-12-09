// What the talk's posts take from the talk: its headmatter and its palette's
// colours. Node only.
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { load } from "@slidev/parser/fs";
import type { PostColours } from "../addons/article/post.ts";
import { TALK } from "../watch/deck.ts";

/** The deck's headmatter. Not the first slide's frontmatter in
 *  `deckSlides()`: there, the first slide is the cover, and the headmatter
 *  (a block with no content) is not a slide. */
export async function headmatter(): Promise<Record<string, unknown>> {
  const deck = await load(
    { roots: [TALK], userRoot: TALK, allowedRoots: [TALK] },
    `${TALK}/slides.md`,
  );
  return deck.headmatter;
}

/** The palette addon's colours that the post uses: the addon that the
 *  headmatter's `addons` names (`palette-<name>`). */
export async function paletteColours(
  headmatter: Record<string, unknown>,
): Promise<PostColours> {
  const addons = headmatter["addons"];
  const palettes = (Array.isArray(addons) ? addons : []).filter(
    (addon): addon is string =>
      typeof addon === "string" && addon.startsWith("palette-"),
  );
  const [palette] = palettes;
  if (palettes.length !== 1 || palette === undefined) {
    throw new Error(
      `the headmatter's addons name ${String(palettes.length)} palettes, not one`,
    );
  }
  const file = join(
    TALK,
    "node_modules",
    `slidev-addon-${palette}`,
    "palette.css",
  );
  const css = await readFile(file, "utf8");
  const colour = (name: string): string => {
    const match = new RegExp(
      `--palette-${name}:\\s*(#[0-9a-fA-F]{6})\\s*;`,
    ).exec(css);
    if (!match?.[1]) throw new Error(`no --palette-${name} in ${file}`);
    return match[1];
  };
  return {
    paper: colour("background"),
    accent: colour("accent"),
    muted: colour("muted"),
    ink: colour("ink"),
  };
}
