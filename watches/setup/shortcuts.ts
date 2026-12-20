// The deck's own keys, after Slidev's. Slidev does not act on them while the
// viewer types in a field.
import { defineShortcutsSetup } from "@slidev/types";
import { pausePresses } from "../watch/clip-pause.ts";

export default defineShortcutsSetup((_, shortcuts) => [
  ...shortcuts,
  {
    name: "pause_clip",
    key: "p",
    fn: () => {
      pausePresses.value += 1;
    },
  },
]);
