// See slidev-client.d.ts: what the watch's layers use of "@slidev/client/constants.ts".

import type { InjectionKey, Ref } from "vue";
import type { SlideRoute } from "./slidev-client";

export const injectionSlidevContext: InjectionKey<{
  nav: {
    currentSlideRoute: SlideRoute;
    currentSlideNo: number;
    clicks: number;
  };
}>;

/** The element of the slide that a component is on. */
export const injectionSlideElement: InjectionKey<Ref<HTMLElement | null>>;

/** A click past a slide's last: every `v-click` shows. */
export const CLICKS_MAX: number;
