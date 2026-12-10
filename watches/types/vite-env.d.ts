// What the talk's code reads of Vite's `import.meta.env`.

interface ImportMetaEnv {
  /** Whether this is the build that a blog post loads, with Slidev's
   *  memory router (addons/article/vite.config.ts). */
  readonly ARTICLE_EMBED: boolean;
  /** What the post takes from the talk: the WordPress tool's values
   *  (addons/article/vite.config.ts). */
  readonly ARTICLE_POST_SETTINGS: import("../addons/article/talk.ts").PostSettings;
  /** "1" for a build to give away, with no private files: the handout's
   *  (handout/pdf.ts). Vite takes a `VITE_` variable from the environment
   *  of the build; with none, it is undefined. */
  readonly VITE_PUBLIC_BUILD?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv & {
    /** The deck's base URL, ending in "/": "/" unless the build gives
     *  Slidev's --base. */
    readonly BASE_URL: string;
  };
}
