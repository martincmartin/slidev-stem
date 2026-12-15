import { defineConfig } from "vite";
import { postSettings } from "./talk.ts";

/** `ARTICLE_EMBED=1` for the build that a blog post loads: the deck's
 *  figures drawn into the post's own page (../../docs/article.md, "The
 *  figures in another page"). Any other value, `0` too, is the ordinary
 *  build. Build it with an absolute `--base`, the URL of its files. */
const EMBED = process.env["ARTICLE_EMBED"] === "1";

export default defineConfig({
  define: { "import.meta.env.ARTICLE_EMBED": JSON.stringify(EMBED) },
  plugins: [
    // What the post takes from the talk (its palette's colours, its source
    // code's address), for the dev server's post page (views/ArticlePage.vue):
    // the WordPress tool reads them in the same way (./talk.ts). The talk's
    // directory is the config's root. A change of palette or of the
    // headmatter's `articleSource` needs a new start of `pnpm dev`.
    {
      name: "article:post-settings",
      async config(config) {
        const root = config.root ?? process.cwd();
        return {
          define: {
            "import.meta.env.ARTICLE_POST_SETTINGS": JSON.stringify(
              await postSettings(root),
            ),
          },
        };
      },
    },
    // The embed build: Slidev's memory router, which does not read the
    // page's address (the post's), and all the CSS in one file, which the
    // app scopes to its boxes at start-up (setup/main.ts). After Slidev's
    // own `define`, which this replaces.
    {
      name: "article:embed",
      enforce: "post",
      apply: () => EMBED,
      config: () => ({
        define: { __SLIDEV_MEMORY_ROUTE__: "true" },
        build: { cssCodeSplit: false },
      }),
    },
  ],
});
