// See slidev-client.d.ts: what the article (addons/article) uses of Slidev's
// internals, which are not its public API. tsconfig.json maps each of these
// module names here. docs/article.md lists them: an upgrade of Slidev may
// change them.

declare module "@slidev/client/composables/useClicks.ts" {
  import type { MaybeRefOrGetter } from "vue";
  import type { SlideRoute } from "@slidev/client";
  /** A slide's clicks, held at `current` (which may change). */
  export interface ClicksContext {
    readonly current: number;
  }
  export function createFixedClicks(
    route: SlideRoute,
    current: MaybeRefOrGetter<number>,
  ): ClicksContext;
}

declare module "@slidev/client/composables/useNav.ts" {
  import type { Ref } from "vue";
  import type { SlideRoute } from "@slidev/client";
  import type { ClicksContext } from "@slidev/client/composables/useClicks.ts";
  /** A nav that shows one slide at its clicks, and goes nowhere. */
  export interface SlidevContextNav {
    readonly currentSlideRoute: Ref<SlideRoute>;
    readonly currentSlideNo: Ref<number>;
    readonly clicks: Ref<number>;
  }
  export function useFixedNav(
    route: SlideRoute,
    clicks: ClicksContext,
  ): SlidevContextNav;
}

declare module "@slidev/client/logic/slides.ts" {
  import type { Ref } from "vue";
  import type { SlideRoute } from "@slidev/client";
  /** Every slide's route, with its frontmatter: what `useNav().slides`
   *  gives, outside a component (setup/main.ts reads it before the app
   *  mounts). */
  export const slides: Ref<SlideRoute[]>;
}

declare module "@slidev/client/env.ts" {
  import type { Ref } from "vue";
  export const slideWidth: Ref<number>;
  export const slideHeight: Ref<number>;
  /** The headmatter's settings. */
  export const configs: {
    title: string;
    author?: string;
    themeConfig: Record<string, unknown>;
  };
}

declare module "@slidev/client/internals/SlideWrapper.vue" {
  import type { DefineComponent } from "vue";
  import type { SlideRoute } from "@slidev/client";
  import type { ClicksContext } from "@slidev/client/composables/useClicks.ts";
  /** One slide at its clicks, with its slide layers. */
  const component: DefineComponent<{
    clicksContext: ClicksContext;
    route: SlideRoute;
  }>;
  export default component;
}

declare module "#slidev/global-layers" {
  import type { DefineComponent } from "vue";
  /** The global-bottom.vue of the talk, its theme and its addons. */
  export const GlobalBottom: DefineComponent;
}
