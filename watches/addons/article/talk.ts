// What a talk's posts take from the talk at `root`, its directory: its
// palette's colours and its source code's address (`postSettings`), from its
// slides.md as Slidev reads it (`loadDeck`, which watch/deck.ts uses too). Node
// only: the WordPress tool and the local posts call it, and the addon's Vite
// config gives the colours to the dev server's post page (vite.config.ts), so
// both have the same values.
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { load } from "@slidev/parser/fs";
import type { PostColours } from "./post.ts";

/** What a post takes from the talk: the palette's colours, and the
 *  address of the talk's source code (the headmatter's `articleSource`), or
 *  `null`. */
export interface PostSettings {
  readonly colours: PostColours;
  readonly source: string | null;
}

/** The post settings of the talk in `root`. */
export async function postSettings(root: string): Promise<PostSettings> {
  const head = await headmatter(root);
  const source = head["articleSource"];
  return {
    colours: await paletteColours(root, head),
    source: typeof source === "string" ? source : null,
  };
}

/** The slides.md of the talk in `root`, as Slidev reads it, with each
 *  `src:` import merged. */
export function loadDeck(root: string): ReturnType<typeof load> {
  return load(
    { roots: [root], userRoot: root, allowedRoots: [root] },
    join(root, "slides.md"),
  );
}

/** The deck's headmatter. Not the first slide's frontmatter in
 *  `deckSlides()`: there, the first slide is the cover, and the headmatter
 *  (a block with no content) is not a slide. */
async function headmatter(root: string): Promise<Record<string, unknown>> {
  return (await loadDeck(root)).headmatter;
}

/** The CSS file of the talk's palette: the addon that the headmatter's
 *  `addons` names (`palette-<name>`). */
export async function paletteCss(root: string): Promise<string> {
  return paletteFile(root, await headmatter(root));
}

function paletteFile(
  root: string,
  headmatter: Record<string, unknown>,
): string {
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
  return join(root, "node_modules", `slidev-addon-${palette}`, "palette.css");
}

/** The palette's colours that the post uses. */
async function paletteColours(
  root: string,
  headmatter: Record<string, unknown>,
): Promise<PostColours> {
  const file = paletteFile(root, headmatter);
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
  };
}
