// What the talk's code reads of Vite's `import.meta.env`.

interface ImportMetaEnv {
  /** Whether this is the build that a blog post loads, with Slidev's
   *  memory router (addons/article/vite.config.ts). */
  readonly ARTICLE_EMBED: boolean;
  /** What the post takes from the talk: the WordPress tool's values
   *  (addons/article/vite.config.ts). */
  readonly ARTICLE_POST_SETTINGS: import("../addons/article/talk.ts").PostSettings;
}

interface ImportMeta {
  readonly env: ImportMetaEnv & {
    /** The deck's base URL, ending in "/": "/" unless the build gives
     *  Slidev's --base. */
    readonly BASE_URL: string;
  };
}
