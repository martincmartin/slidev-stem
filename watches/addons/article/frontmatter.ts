// A line of text from a slide's frontmatter that a reader sees: the slide's
// title, eyebrow and the like in the article (plan.ts), and its history line.
//
// Not an oversight: with the history line in a file of its own, the bundler
// warned of a cycle between its chunks (INEFFECTIVE_CHUNK_OPTIMIZATION).

/** The text of the frontmatter's `key`, trimmed, or `null` if the slide does
 *  not set it. Throws if the value is not a string with text: YAML reads a
 *  bare `1675` as a number, and the page would show nothing. `hint` ends the
 *  error's message. */
export function frontmatterText(
  frontmatter: Record<string, unknown>,
  key: string,
  hint = "",
): string | null {
  const value = frontmatter[key];
  if (value === undefined || value === null) return null;
  if (typeof value !== "string" || value.trim() === "") {
    throw new Error(
      `${key}: ${JSON.stringify(value)} is not a line of text${hint}`,
    );
  }
  return value.trim();
}

/** The frontmatter key of the history line. */
const HISTORY_KEY = "history";

/** The slide's history line, or `null` if it has none: when its subject became
 *  practical ("c. 1430"). The speaker does not say it. The slide shows it in a
 *  corner (the talk's slide-top.vue), and the article under the slide's heading
 *  (docs/slide-patterns.md, "The history line"). Throws if the value is not a
 *  string with text: YAML reads `history: 1675` as a number, and the line
 *  would show nothing. */
export function historyOf(frontmatter: Record<string, unknown>): string | null {
  return frontmatterText(
    frontmatter,
    HISTORY_KEY,
    '; quote a bare year ("1675")',
  );
}
