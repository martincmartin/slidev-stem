// What the talk's code reads of Vite's `import.meta.env`.

interface ImportMetaEnv {
  /** Whether this is the build that a blog post loads, with Slidev's
   *  memory router (addons/article/vite.config.ts). */
  readonly ARTICLE_EMBED: boolean;
  /** What the post takes from the talk: the WordPress tool's values
   *  (addons/article/vite.config.ts). */
  readonly ARTICLE_POST_SETTINGS: import("../addons/article/talk.ts").PostSettings;
  /** "1" for the handout's build (docs/handout.md): it has the private
   *  photos, and no song lines or titles, since its pages do not move. The
   *  handout's tool sets it in the environment of the build; in any other
   *  build it is undefined. */
  readonly VITE_HANDOUT_BUILD?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv & {
    /** The deck's base URL, ending in "/": "/" unless the build gives
     *  Slidev's --base. */
    readonly BASE_URL: string;
  };
}
