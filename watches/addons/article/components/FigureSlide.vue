<script setup lang="ts">
// The slide of a figure at the figure's click: the talk's bottom layer
// (global-bottom.vue), and the slide with its slide layers. As Slidev's
// `PrintSlideClick`, but with no top layer (global-top.vue). From 53.5, Slidev
// puts its drawing canvas and its recording view there. The page has one
// drawing canvas, so each figure mounted it again, and logged an error. A
// talk's own global-top.vue is not in a figure either.
import { GlobalBottom } from "#slidev/global-layers";
import { createFixedClicks } from "@slidev/client/composables/useClicks.ts";
import { useFixedNav } from "@slidev/client/composables/useNav.ts";
import {
  injectionSlideElement,
  injectionSlidevContext,
} from "@slidev/client/constants.ts";
import { configs, slideHeight, slideWidth } from "@slidev/client/env.ts";
import SlideWrapper from "@slidev/client/internals/SlideWrapper.vue";
import type { SlideRoute } from "@slidev/client";
import { provide, reactive, useTemplateRef } from "vue";

const props = defineProps<{
  route: SlideRoute;
  clicks: number;
}>();

const clicksContext = createFixedClicks(props.route, () => props.clicks);
provide(
  injectionSlidevContext,
  reactive({
    nav: useFixedNav(props.route, clicksContext),
    configs,
    themeConfigs: configs.themeConfig,
  }),
);
provide(injectionSlideElement, useTemplateRef<HTMLElement>("slide"));
</script>

<template>
  <div
    ref="slide"
    :style="{
      width: `${String(slideWidth)}px`,
      height: `${String(slideHeight)}px`,
    }"
  >
    <GlobalBottom />
    <SlideWrapper :clicks-context="clicksContext" :route="route" />
  </div>
</template>
