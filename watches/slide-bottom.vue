<script setup lang="ts">
// Under each slide that shows the watch or the diving board, a marker, so one
// sibling rule can make the slide see-through. Where the slide is not the live
// one (print and export, the overview, the presenter's "next" pane), a still of
// its view, from one renderer shared by the page. The still shows the slide's
// state at the click of this page (`$clicks`): an export has one page for each
// click. The global nav is not that click: a printed page gets a fixed nav of
// its own. `data-waitfor` makes `slidev export` wait until the still is drawn.
// A printed page's render context is "slide", so print mode comes from the
// page's nav. `data-watch` is the state that the still shows, for
// art/print-check.ts. The diving board is posed the same way, at its pose for
// this page's click (components/ DivingBoard.vue with `live` false); the live
// board is in global-bottom.vue. While the posed board's picture shows, it
// covers the still, as the live board covers the live watch. The still's layer
// paints the paper, as the live layer does, also while its still is covered:
// the slide over it is see-through. This layer is outside the slide's
// `.slidev-layout`, so it takes the slide's palette as global-bottom.vue does:
// the still is drawn in its colours, and the board gets its variables. With
// the still, the time scale at the page's click
// (components/ TimeScale.vue), where the slide shows it (`watchTimeScale`),
// and the pushes' arrows (components/PushArrows.vue), where it shows them
// (`watchPushes`), at the still's moment of the mechanism. A
// printed page of one slide (`/N?print=clicks`) mounts every slide but shows
// only its own: the others draw no still. Each page of the PDF has a nav of its
// own, whose slide is the page's, so every page draws its still.
import { useNav, useSlideContext } from "@slidev/client";
import { computed, ref, watch as onChange } from "vue";
import DivingBoard from "./components/DivingBoard.vue";
import PushArrows from "./components/PushArrows.vue";
import StoryMaps from "./components/StoryMaps.vue";
import TimeScale from "./components/TimeScale.vue";
import { boardState } from "./watch/board.ts";
import { slidePalette } from "./watch/palette.ts";
import { settled } from "./globe/voyage.ts";
import { loadedArt, loadedGlobe, watchStills } from "./watch/instance.ts";
import { pushesLayerAt } from "./watch/pushes.ts";
import { stillMoment } from "./watch/stills.ts";
import {
  stageState,
  timeScaleAt,
  voyageState,
  voyageFor,
  watchState,
} from "./watch/state.ts";

/** The page's art (watch/instance.ts), and the story maps of its globe:
 *  none on a page that does not show the globe. */
const art = loadedArt();
const stories = loadedGlobe()?.stories ?? [];

const { $frontmatter, $renderContext, $clicks, $page } = useSlideContext();
const LIVE = ["slide", "presenter"];
const { isPrintMode, currentSlideNo } = useNav();
const state = computed(() => watchState($frontmatter, $clicks.value));
const notLive = computed(
  () => isPrintMode.value || !LIVE.includes($renderContext.value),
);
/** A slide that a printed page mounts but does not show. */
const hiddenInPrint = computed(
  () => isPrintMode.value && currentSlideNo.value !== $page.value,
);
const needsStill = computed(
  () => state.value !== undefined && notLive.value && !hiddenInPrint.value,
);
const posed = computed(() => boardState($frontmatter, $clicks.value));
/** The click's speed-up, where the still shows the time scale. */
const timeScale = computed(() =>
  timeScaleAt($frontmatter, $clicks.value, state.value, needsStill.value),
);
/** The click's pushes' arrows, where the still shows them, and the still's
 *  moment of the mechanism. */
const pushes = computed(() =>
  pushesLayerAt(art, $frontmatter, $clicks.value, needsStill.value),
);
const stillTime = computed(() =>
  state.value ? stillMoment(art.design.timing, state.value).time : undefined,
);
/** Read only where a still or a posed board needs it. */
const palette = computed(() => slidePalette($frontmatter["class"]));
const board = computed(() =>
  notLive.value && posed.value
    ? { state: posed.value, atOnce: true }
    : undefined,
);
const source = ref<string>();
/** The still's camera: the story maps over the globe take it. */
const pose = computed(() => {
  if (!needsStill.value || !state.value) return undefined;
  const { view, tilt, turn } = stageState(art, state.value);
  return { view, tilt, turn };
});
/** The story map's marks at the click, settled. */
const voyage = computed(() =>
  settled(
    pose.value
      ? voyageFor(
          art,
          stories,
          state.value,
          voyageState($frontmatter, $clicks.value),
        )
      : null,
  ),
);
/** The posed board's last `cover`; it holds only while the board is there. */
const cover = ref(false);
const covered = computed(() => board.value !== undefined && cover.value);

onChange(
  () => (needsStill.value ? state.value : undefined),
  async (shown) => {
    if (!shown) return;
    const picture = await watchStills().of(shown, palette.value.palette);
    if (state.value === shown) source.value = picture; // not a click that has passed
  },
  { immediate: true },
);
</script>

<template>
  <!-- the live board is in the watch's layer too: the slide must show it -->
  <i v-if="state || posed" class="watch-marker" aria-hidden="true" />
  <div
    v-if="needsStill"
    class="watch-still"
    :class="{ 'watch-still-covered': covered }"
    :style="palette.variables"
    :data-watch="JSON.stringify(state)"
    data-waitfor=".watch-still-image"
  >
    <img v-if="source" class="watch-still-image" :src="source" alt="" />
    <StoryMaps v-if="pose" :pose="pose" :voyage="voyage" />
  </div>
  <PushArrows
    v-if="pushes"
    :style="palette.variables"
    :model="undefined"
    :shown="pushes"
    :time="stillTime"
  />
  <TimeScale
    v-if="timeScale !== undefined"
    :style="palette.variables"
    :model="undefined"
    :shown="timeScale"
  />
  <DivingBoard
    v-if="board"
    :style="palette.variables"
    :target="board"
    :live="false"
    @cover="(covers: boolean) => (cover = covers)"
  />
</template>
