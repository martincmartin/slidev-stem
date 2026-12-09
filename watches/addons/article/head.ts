// Slidev's head manager (unhead): it writes the page's <title> and <html>'s
// attributes. The dev server's post page sets its title through it
// (views/ArticlePage.vue), and the embed build stops its writes
// (setup/main.ts). unhead provides itself under the key "usehead": not a
// public API of Slidev's (../../docs/article.md, "How the code is split").
import { inject } from "vue";

/** What the article needs of unhead. */
export interface HeadManager {
  /** Add a title, which unhead writes, and would overwrite one set on
   *  `document`. */
  push(input: { title: string }): {
    patch(input: { title: string }): void;
    dispose(): void;
  };
  /** Its hooks (hookable's `hook`). */
  readonly hooks: {
    hook(
      name: "dom:beforeRender",
      run: (context: { shouldRender: boolean }) => void,
    ): unknown;
  };
}

function isHeadManager(value: unknown): value is HeadManager {
  if (
    typeof value !== "object" ||
    value === null ||
    !("push" in value) ||
    typeof value.push !== "function" ||
    !("hooks" in value)
  )
    return false;
  const hooks: unknown = value.hooks;
  return (
    typeof hooks === "object" &&
    hooks !== null &&
    "hook" in hooks &&
    typeof hooks.hook === "function"
  );
}

/** The app's head manager. Call it where `inject` works: in a component's
 *  setup, or in `app.runWithContext`. Throws if there is none. */
export function injectHead(): HeadManager {
  const head: unknown = inject("usehead", null);
  if (!isHeadManager(head))
    throw new Error("no head manager (unhead) to inject");
  return head;
}
