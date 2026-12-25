// Exits with 1 if the private photos are not there (private-media.ts).
// `pnpm handout` runs it first: the handout shows them, and without their
// folder the build shows each photo's name, with no error.
//
//     node watch/check-private-media.ts

import { statSync } from "node:fs";
import { join } from "node:path";
import { TALK } from "./deck.ts";

const MEDIA = join(TALK, "..", "..", "stem-private", "watches", "media");

if (statSync(MEDIA, { throwIfNoEntry: false })?.isDirectory() !== true) {
  console.error(
    `no private photos at ${MEDIA}: the handout shows them (clone stem-private beside the checkout: ../docs/talks.md, "Private files")`,
  );
  process.exitCode = 1;
}
