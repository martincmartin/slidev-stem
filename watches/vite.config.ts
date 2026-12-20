// The talk's own Vite config, which Slidev merges with its own and the
// addons'. It prints the URLs of the talk's own pages on the dev server: the
// article (docs/article.md), the handout page (docs/handout.md) and the
// explorer (docs/watch.md, "The explorer"). And it watches the private files,
// which are outside the talk.

import { join } from "node:path";
import { styleText } from "node:util";
import { defineConfig } from "vite";

/** The talk's pages on the dev server that Slidev's list of URLs does not
 *  name: each one's label, and its path after the base. */
const DEV_PAGES = [
  { label: "article", path: "article" },
  { label: "handout", path: "handout" },
  { label: "watch explorer", path: "watch/explorer/" },
] as const;

/** The width of Slidev's labels, up to its `>`. */
const LABEL_WIDTH = 22;

/** The talk's private files, beside the checkout (../docs/talks.md, "Private
 *  files"). */
const PRIVATE_FILES = join(import.meta.dirname, "../../stem-private/watches");

export default defineConfig({
  plugins: [
    // Vite watches the talk's folder for new files, and the private files are
    // outside it. Without this, the server does not see a new photo, and the
    // slide that shows it is blank until a restart (watch/private-media.ts).
    {
      name: "talk:watch-private-files",
      configureServer(server) {
        server.watcher.add(PRIVATE_FILES);
      },
    },
    // Slidev's dev server prints its own URLs and has no hook to add one. So
    // print the talk's after them: Slidev prints its list in one step, right
    // after the server starts listening, and a timer runs after that step.
    // Each line looks like Slidev's: a dim label, and the URL in blue, with
    // its port in bold.
    {
      name: "talk:print-urls",
      configureServer(server) {
        const httpServer = server.httpServer;
        httpServer?.once("listening", () => {
          const address = httpServer.address();
          if (address === null || typeof address === "string") return;
          const portAndBase = `${String(address.port)}${server.config.base.replace(/\/$/, "")}`;
          setTimeout(() => {
            const lines = DEV_PAGES.map(({ label, path }) => {
              const url = `http://localhost:${styleText("bold", portAndBase)}/${path}`;
              return `${styleText("dim", `  ${label}`.padEnd(LABEL_WIDTH))}> ${styleText("blue", url)}`;
            });
            console.log(`${lines.join("\n")}\n`);
          });
        });
      },
    },
  ],
});
