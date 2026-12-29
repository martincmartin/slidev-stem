// What the talk's code reads of Vite's `import.meta.env`.

interface ImportMetaEnv {
  /** Whether this is the build that a blog post loads, with Slidev's
   *  memory router (addons/article/vite.config.ts). */
  readonly ARTICLE_EMBED: boolean;
  /** What the post takes from the talk: the WordPress tool's values
   *  (addons/article/vite.config.ts). */
  readonly ARTICLE_POST_SETTINGS: import("../addons/article/talk.ts").PostSettings;
  /** The handout's builds (docs/handout.md), which have the private photos:
   *  "1" for the PDF, which has no song lines or titles, since its pages do
   *  not move, and "web" for the live page on the web, which has the lines.
   *  The handout's tool sets it in the environment of the build; in any other
   *  build it is undefined. */
  readonly VITE_HANDOUT_BUILD?: import("slidev-addon-handout/src/deck.ts").HandoutBuild;
}

interface ImportMeta {
  readonly env: ImportMetaEnv & {
    /** The deck's base URL, ending in "/": "/" unless the build gives
     *  Slidev's --base. */
    readonly BASE_URL: string;
  };
}
