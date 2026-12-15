<script setup lang="ts">
// Photos on the two sides of a slide, or one across it, by click, and the
// year of the newest at the bottom middle (docs/slide-patterns.md, "Two sides
// of a trend"). The slide gives a step for each click (`steps`);
// watch/photo-sides.ts finds where each photo is, and the year. A photo that
// leaves fades out first, with the old year; then a photo that changes its
// place moves; then a photo that arrives fades in, with its year.
//
// The photos are private files (../../docs/talks.md, "Private files"). With
// none, as on the publish run, each frame shows the photo's name. The embed
// build never has them; the handout's build has them (docs/handout.md).
import { useSlideContext } from "@slidev/client";
import { computed } from "vue";
import {
  arrivalsAt,
  fitsAspect,
  movesAt,
  photosOf,
  poseAt,
  yearAt,
  yearsOf,
  type SidePhoto,
  type SideStep,
} from "../watch/photo-sides.ts";

const props = defineProps<{ steps: readonly SideStep[] }>();

const MEDIA = "../../../stem-private/watches/media/";
const media: Record<string, string> = import.meta.env.ARTICLE_EMBED
  ? {}
  : import.meta.glob<string>(
      "../../../stem-private/watches/media/*.{avif,jpg,png,webp}",
      { eager: true, query: "?url", import: "default" },
    );
const hasMedia = Object.keys(media).length > 0;

function source(photo: SidePhoto): string | undefined {
  if (!hasMedia) return undefined;
  const url = media[`${MEDIA}${photo.file}`];
  if (url === undefined)
    throw new Error(`PhotoSides: no ${photo.file} in ${MEDIA}`);
  return url;
}

const photos = photosOf(props.steps).map((photo) => ({
  photo,
  source: source(photo),
}));
// The click of this slide, or of the printed page: never the global nav.
const { $clicks } = useSlideContext();
const poses = computed(() => {
  const arrivals = arrivalsAt(props.steps, $clicks.value);
  return photos.map((shown) => ({
    ...shown,
    ...poseAt(props.steps, shown.photo, $clicks.value),
    arrives: arrivals.includes(shown.photo),
  }));
});
const years = yearsOf(props.steps);
const year = computed(() => yearAt(props.steps, $clicks.value));
const waitsForMove = computed(() => movesAt(props.steps, $clicks.value));

/** A frame takes its size from the photo's `aspect` before the picture loads,
 *  so a picture of another shape would be cropped with no error. */
function checkAspect(photo: SidePhoto, event: Event): void {
  const picture = event.currentTarget;
  if (!(picture instanceof HTMLImageElement)) return;
  if (!fitsAspect(photo, picture.naturalWidth, picture.naturalHeight))
    throw new Error(
      `PhotoSides: ${photo.file} is ${String(picture.naturalWidth)} × ${String(picture.naturalHeight)}, not of aspect ${String(photo.aspect)}`,
    );
}
</script>

<template>
  <div class="photo-sides" :class="{ 'waits-for-move': waitsForMove }">
    <!-- This comment is inside the root: before it, a build gives the
    component two roots (the slidev-practices skill). -->
    <div
      v-for="(pose, index) in poses"
      :key="index"
      class="side-photo in-figure"
      :data-waitfor="pose.source === undefined ? undefined : 'img'"
      :class="[
        pose.place,
        {
          shown: pose.shown,
          arrives: pose.arrives,
          covers: pose.photo.covers === true,
          cutout: pose.photo.cutout !== undefined,
        },
      ]"
      :style="{
        '--aspect': pose.photo.aspect,
        '--zoom': pose.photo.zoom ?? 1,
        '--focus-x': pose.photo.focus?.x ?? 0.5,
        '--focus-y': pose.photo.focus?.y ?? 0.5,
        '--cutout-height': pose.photo.cutout?.height ?? 1,
      }"
    >
      <img
        v-if="pose.source !== undefined"
        class="side-picture"
        :src="pose.source"
        :alt="pose.photo.alt"
        @load="checkAspect(pose.photo, $event)"
      />
      <div v-else class="side-picture side-stand-in">
        {{ pose.photo.name }}
      </div>
    </div>
    <div
      v-for="shownYear in years"
      :key="shownYear"
      class="side-year in-figure"
      :class="{ shown: shownYear === year }"
    >
      {{ shownYear }}
    </div>
  </div>
</template>

<style scoped>
/* Each photo bleeds (../../docs/slide-layout.md): from the slide's top to
   its bottom, with square corners. A photo alone keeps its shape, in the
   middle: a cover of the whole slide cropped the Apple Watch's band. A photo
   on a side fills its half of the slide, from its edge to the middle line,
   where it meets the other side's photo.

   The frame cuts the picture. The picture is the smallest size that fills
   the frame, times its --zoom, and its focus is at the frame's middle, as far
   as the picture reaches: the clamps keep the frame filled. The frame is a
   size container, so the picture's size follows the frame's width as it
   moves (cqw, cqh). A photo that `covers` the slide when it is alone keeps
   that size on a side, so its sides are cropped more. */
.photo-sides {
  --slide-width: 980px;
  --slide-height: 552px;
  --move: 0.8s;
  position: absolute;
  inset: 0;
}
.side-photo {
  --width: calc(var(--slide-height) * var(--aspect));
  position: absolute;
  top: 0;
  left: calc(50% - var(--width) / 2);
  width: var(--width);
  height: 100%;
  overflow: hidden;
  container-type: size;
  opacity: 0;
  transition-property: left, width, opacity;
  transition-duration: var(--move), var(--move), var(--text-fade);
  transition-timing-function: ease-in-out;
  transition-delay: var(--text-fade), var(--text-fade), 0s;
}
.side-photo.left,
.side-photo.right {
  --width: 50%;
}
.side-photo.full.covers {
  --width: 100%;
}
.side-photo.left {
  left: 0;
}
.side-photo.right {
  left: calc(100% - var(--width));
}
/* A photo or a year that arrives waits for those that leave, and for a
   move. One that leaves fades out at once. */
.side-photo.shown {
  opacity: 1;
  transition-delay: var(--text-fade), var(--text-fade), var(--text-fade);
}
.waits-for-move .side-photo.shown.arrives {
  transition-delay:
    var(--text-fade), var(--text-fade), calc(var(--text-fade) + var(--move));
}
.side-picture {
  display: block;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  border-radius: 0;
}
img.side-picture {
  --picture-width: calc(max(100cqw, 100cqh * var(--aspect)) * var(--zoom));
  --picture-height: calc(var(--picture-width) / var(--aspect));
  position: absolute;
  top: clamp(
    calc(100cqh - var(--picture-height)),
    calc(50cqh - var(--focus-y) * var(--picture-height)),
    0px
  );
  left: clamp(
    calc(100cqw - var(--picture-width)),
    calc(50cqw - var(--focus-x) * var(--picture-width)),
    0px
  );
  width: var(--picture-width);
  max-width: none;
  height: var(--picture-height);
}
/* A cutout is drawn whole, at the height that it gives, in the frame's
   middle: the paper around it is its background. */
.cutout img.side-picture {
  --picture-height: calc(var(--cutout-height) * var(--slide-height));
  --picture-width: calc(var(--picture-height) * var(--aspect));
  top: calc(50cqh - var(--picture-height) / 2);
  left: calc(50cqw - var(--picture-width) / 2);
}
.covers img.side-picture {
  --picture-width: calc(
    max(var(--slide-width), var(--slide-height) * var(--aspect)) * var(--zoom)
  );
}
.side-stand-in {
  display: grid;
  place-items: center;
  padding: 16px;
  font-size: 35px;
  font-weight: 600;
  line-height: 1.25;
  text-align: center;
  background: var(--palette-panel);
  border: 1px solid var(--palette-border);
}
/* The year stands on the photos, in the house's type for text beside a
   picture (../../docs/slide-layout.md) and the paper's outline, as the
   history line does (docs/slide-patterns.md). */
.side-year {
  position: absolute;
  bottom: 16px;
  left: 0;
  width: 100%;
  font-size: 35px;
  font-weight: 600;
  line-height: 1.25;
  text-align: center;
  white-space: nowrap;
  -webkit-text-stroke: 6px var(--palette-background);
  paint-order: stroke fill;
  opacity: 0;
  transition: opacity var(--text-fade);
}
.side-year.shown {
  opacity: 1;
  transition-delay: var(--text-fade);
}
.waits-for-move .side-year.shown {
  transition-delay: calc(var(--text-fade) + var(--move));
}
</style>
